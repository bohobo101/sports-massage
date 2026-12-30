import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { FeedbackData } from '../components/FeedbackForm';
import { trackEvent } from '../lib/analytics';
import { FAKE_AUTH, firebaseConfig, firebaseReady, SITE_URL } from './config';
import { appError } from './errors';

export type SignInMethod = 'google' | 'password' | 'emailLink';
/** `teacher` (the superuser role) comes from the `superusers/{uid}` document, which is added only in the Firebase console, never by the app. */
export interface AppUser { uid: string; email: string | null; name: string | null; method: SignInMethod; teacher?: boolean }

export interface TeacherNoteData { message: string; page: string; lessonId?: string; uid: string }

export interface AuthBackend {
  watch(cb: (u: AppUser | null) => void): () => void;
  signInGoogle(): Promise<void>;
  signInPassword(email: string, password: string): Promise<void>;
  createAccount(email: string, password: string): Promise<void>;
  resetPassword(email: string): Promise<void>;
  sendLink(email: string): Promise<void>;
  /** Finishes an email sign-in link if the page was opened from one. */
  completeLink(email?: string): Promise<'none' | 'done' | 'needs-email'>;
  signOut(): Promise<void>;
  /** Fresh identity check, then deletes the person's data and account (GDPR right to erasure). */
  deleteAccount(password?: string): Promise<void>;
  sendFeedback(d: FeedbackData): Promise<void>;
  /** Teacher-only. Goes to `teacherFeedback/`, which the rules reject for everyone else. */
  sendTeacherNote(d: TeacherNoteData): Promise<void>;
}

// How the person last signed in on this device, so delete account knows which identity check to ask for.
const METHOD_KEY = 'sm:sign-in-method';
const LINK_EMAIL_KEY = 'sm:email-for-link';
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* blocked */ } },
  del: (k: string) => { try { localStorage.removeItem(k); } catch { /* blocked */ } },
};
const remember = (m: SignInMethod) => store.set(METHOD_KEY, m);
const lastMethod = (): SignInMethod => (store.get(METHOD_KEY) as SignInMethod | null) ?? 'password';

/** Real backend. Firebase loads in its own file after the first screen, so the app opens fast. */
function firebaseBackend(): AuthBackend {
  const load = (() => {
    let p: ReturnType<typeof boot> | null = null;
    return () => (p ??= boot());
  })();
  async function boot() {
    const [{ initializeApp }, a, f] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
    const app = initializeApp(firebaseConfig);
    return { a, f, auth: a.getAuth(app), db: f.getFirestore(app) };
  }
  const toUser = (u: { uid: string; email: string | null; displayName: string | null; providerData: { providerId: string }[] }): AppUser => ({
    uid: u.uid, email: u.email, name: u.displayName,
    method: u.providerData.some((p) => p.providerId === 'google.com') ? 'google' : lastMethod() === 'emailLink' ? 'emailLink' : 'password',
  });

  return {
    watch(cb) {
      let stop = () => {};
      let live = true;
      void load().then(({ a, f, auth, db }) => {
        if (!live) return;
        stop = a.onAuthStateChanged(auth, async (u) => {
          if (!u) return cb(null);
          // Reading your own superusers document is allowed by the rules. Anything else counts as not a teacher.
          const teacher = await Promise.all([f.getDoc(f.doc(db, 'superusers', u.uid)).then((s) => s.exists(), () => false), f.getDoc(f.doc(db, 'roles', u.uid)).then((s) => s.data()?.teacher === true, () => false)]).then(([a, b]) => a || b);
          if (live) cb({ ...toUser(u), teacher });
        });
      });
      return () => { live = false; stop(); };
    },
    async signInGoogle() {
      const { a, auth } = await load();
      const r = await a.signInWithPopup(auth, new a.GoogleAuthProvider());
      remember('google');
      trackEvent(a.getAdditionalUserInfo(r)?.isNewUser ? 'sign_up' : 'login', { method: 'google' });
    },
    async signInPassword(email, password) {
      const { a, auth } = await load();
      await a.signInWithEmailAndPassword(auth, email, password);
      remember('password'); trackEvent('login', { method: 'password' });
    },
    async createAccount(email, password) {
      const { a, auth } = await load();
      await a.createUserWithEmailAndPassword(auth, email, password);
      remember('password'); trackEvent('sign_up', { method: 'password' });
    },
    async resetPassword(email) {
      const { a, auth } = await load();
      await a.sendPasswordResetEmail(auth, email);
    },
    async sendLink(email) {
      const { a, auth } = await load();
      const url = (location.origin.startsWith('http://localhost') ? location.origin : SITE_URL) + '/account';
      await a.sendSignInLinkToEmail(auth, email, { url, handleCodeInApp: true });
      store.set(LINK_EMAIL_KEY, email);
    },
    async completeLink(email) {
      if (!/[?&](oobCode|apiKey)=/.test(location.search)) return 'none';
      const { a, auth } = await load();
      if (!a.isSignInWithEmailLink(auth, location.href)) return 'none';
      const address = email ?? store.get(LINK_EMAIL_KEY);
      if (!address) return 'needs-email';
      await a.signInWithEmailLink(auth, address, location.href);
      store.del(LINK_EMAIL_KEY); remember('emailLink'); trackEvent('login', { method: 'email_link' });
      history.replaceState(null, '', location.pathname);
      return 'done';
    },
    async signOut() {
      const { a, auth } = await load();
      await a.signOut(auth);
    },
    async deleteAccount(password) {
      const { a, f, auth, db } = await load();
      const u = auth.currentUser;
      if (!u) throw appError('auth/requires-recent-login');
      if (u.providerData.some((p) => p.providerId === 'google.com')) await a.reauthenticateWithPopup(u, new a.GoogleAuthProvider());
      else if (password && u.email) await a.reauthenticateWithCredential(u, a.EmailAuthProvider.credential(u.email, password));
      // Delete saved data first, while the rules still recognise the person. Add new collections here as they are built.
      await f.deleteDoc(f.doc(db, 'users', u.uid)).catch(() => { /* nothing saved yet */ });
      await a.deleteUser(u);
      store.del(METHOD_KEY);
    },
    async sendFeedback(d) {
      const { f, db } = await load();
      await f.addDoc(f.collection(db, 'feedback'), { message: d.message, kind: d.kind, uid: d.uid, images: d.images ?? [], createdAt: f.serverTimestamp() });
    },
    async sendTeacherNote(d) {
      const { f, db } = await load();
      const data: Record<string, unknown> = { message: d.message, page: d.page, uid: d.uid, createdAt: f.serverTimestamp() };
      if (d.lessonId) data.lessonId = d.lessonId;
      await f.addDoc(f.collection(db, 'teacherFeedback'), data);
    },
  };
}

/** Used before Firebase is set up: the app still works for guests, and sign-in explains itself. */
function notConfiguredBackend(): AuthBackend {
  const no = async () => { throw appError('app/not-configured'); };
  return {
    watch: (cb) => { cb(null); return () => {}; },
    signInGoogle: no, signInPassword: no, createAccount: no, resetPassword: no, sendLink: no,
    completeLink: async () => 'none', signOut: async () => {}, deleteAccount: no, sendFeedback: no, sendTeacherNote: no,
  };
}

/** Pretend backend for the automated accessibility check only (VITE_E2E_FAKE_AUTH=1). Cloud test runs cannot sign in. */
function fakeBackend(): AuthBackend {
  const KEY = 'e2e:user';
  const subs = new Set<(u: AppUser | null) => void>();
  const read = (): AppUser | null => { const v = store.get(KEY); return v ? JSON.parse(v) as AppUser : null; };
  const set = (u: AppUser | null) => { if (u) store.set(KEY, JSON.stringify(u)); else store.del(KEY); subs.forEach((s) => s(u)); };
  const as = (email: string, method: SignInMethod) => async () => set({ uid: 'test-user', email, name: null, method });
  return {
    watch: (cb) => { subs.add(cb); cb(read()); return () => { subs.delete(cb); }; },
    signInGoogle: as('learner@example.com', 'google'),
    signInPassword: (e) => as(e, 'password')(), createAccount: (e) => as(e, 'password')(),
    resetPassword: async () => {}, sendLink: async () => {}, completeLink: async () => 'none',
    signOut: async () => set(null), deleteAccount: async () => set(null), sendFeedback: async () => {}, sendTeacherNote: async () => {},
  };
}

interface AuthState { ready: boolean; user: AppUser | null; configured: boolean; api: AuthBackend }
const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children, backend }: { children: ReactNode; backend?: AuthBackend }) {
  const api = useMemo(() => backend ?? (FAKE_AUTH ? fakeBackend() : firebaseReady ? firebaseBackend() : notConfiguredBackend()), [backend]);
  const [state, setState] = useState<{ ready: boolean; user: AppUser | null }>({ ready: false, user: null });
  useEffect(() => api.watch((user) => setState({ ready: true, user })), [api]);
  const value = useMemo(() => ({ ...state, api, configured: FAKE_AUTH || firebaseReady || !!backend }), [state, api, backend]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used inside <AuthProvider>');
  return v;
}
