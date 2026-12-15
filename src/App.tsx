import { useEffect, useRef, useState, type ComponentType } from 'react';
import Footer from '../components/Footer';
import HeaderTip from '../components/HeaderTip';
import { InstallButton, UpdateBanner } from '../components/UpdateBanner';
import { trackPage } from '../lib/analytics';
import { isIos } from '../lib/pwa';
import { AuthProvider, useAuth } from './auth';
import TeacherNote from '../components/TeacherNote';
import { useSettings } from './settings';
import { APP_NAME, CONTACT_EMAIL, CF_BEACON_TOKEN } from './config';
import { normalise, onLinkClick, usePath } from './router';
import Account from './pages/Account';
import Feedback from './pages/Feedback';
import Favourites from './pages/Favourites';
import Lessons from './pages/Lessons';
import Review from './pages/Review';
import Practise from './pages/Practise';
import MuscleCards from './pages/MuscleCards';
import Mnemonics from './pages/Mnemonics';
import { LessonRoute, lessonTitle } from './pages/Lesson';
import { lessonById } from './lessons';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Privacy from './pages/Privacy';
import Settings from './pages/Settings';

/** Teacher feedback button: only rendered for the teacher role (`roles/{uid}` in Firestore). */
function TeacherSlot({ path }: { path: string }) {
  const { user, api } = useAuth();
  const { teacherMode } = useSettings();
  if (!user?.teacher || !teacherMode) return null;
  const lessonId = path.startsWith('/lessons/') ? path.slice('/lessons/'.length) : undefined;
  return <TeacherNote page={path} lessonId={lessonId} uid={user.uid} send={(d) => api.sendTeacherNote(d)} />;
}

/** Every page has a unique title (PLAYBOOK section 15). */
export const ROUTES: Record<string, { title: string; Page: ComponentType }> = {
  '/': { title: APP_NAME, Page: Home },
  '/account': { title: `Your account | ${APP_NAME}`, Page: Account },
  '/favourites': { title: `Favourites | ${APP_NAME}`, Page: Favourites },
  '/feedback': { title: `Send feedback | ${APP_NAME}`, Page: Feedback },
  '/lessons': { title: `Lessons | ${APP_NAME}`, Page: Lessons },
  '/practise': { title: `Practise | ${APP_NAME}`, Page: Practise },
  '/review': { title: `Questions to revisit | ${APP_NAME}`, Page: Review },
  '/muscle-cards': { title: `Muscle cards | ${APP_NAME}`, Page: MuscleCards },
  '/mnemonics': { title: `Mnemonic bank | ${APP_NAME}`, Page: Mnemonics },
  '/privacy': { title: `Privacy notice | ${APP_NAME}`, Page: Privacy },
  '/settings': { title: `Settings | ${APP_NAME}`, Page: Settings },
};
const NOT_FOUND = { title: `Page not found | ${APP_NAME}`, Page: NotFound };

/** /lessons/<id> routes: one page component, a title from the lesson itself. */
function lessonRoute(path: string): { title: string; Page: ComponentType } | undefined {
  if (!path.startsWith('/lessons/')) return undefined;
  const lesson = lessonById(path.slice('/lessons/'.length));
  return lesson ? { title: lessonTitle(lesson), Page: LessonRoute } : undefined;
}
const NAV = [['/', 'Home'], ['/lessons', 'Lessons'], ['/practise', 'Practise'], ['/settings', 'Settings'], ['/feedback', 'Feedback'], ['/account', 'Account']] as const;

/** Simple line icons beside each menu item. Decorative: the text label carries the meaning. */
const ICON_PATHS: Record<string, string[]> = {
  '/': ['M3 11l9-8 9 8v9h-6v-6H9v6H3z'],
  '/lessons': ['M5 3h13a1 1 0 0 1 1 1v15H6a1 1 0 0 0-1 1V3z', 'M9 7h6', 'M9 11h6'],
  '/practise': ['M4 12l5 5L20 6'],
  '/settings': ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  '/feedback': ['M4 5h16v11H9l-5 4z'],
  '/account': ['M4 21c0-4 3.6-6 8-6s8 2 8 6'],
};
function NavIcon({ href }: { href: string }) {
  const paths = ICON_PATHS[href] ?? [];
  return (
    <svg className="nav-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => <path key={d} d={d} />)}
      {href === '/settings' && <><circle cx="9" cy="6" r="2" fill="currentColor" /><circle cx="15" cy="12" r="2" fill="currentColor" /><circle cx="8" cy="18" r="2" fill="currentColor" /></>}
      {href === '/account' && <circle cx="12" cy="8" r="4" />}
    </svg>
  );
}

export default function App() {
  const path = normalise(usePath());
  const route = ROUTES[path] ?? lessonRoute(path) ?? NOT_FOUND;
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setMenuOpen(false); }, [path]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, []);

  useEffect(() => {
    document.addEventListener('click', onLinkClick);
    return () => document.removeEventListener('click', onLinkClick);
  }, []);

  // On route change: new title, page view (only sent after consent), and focus the h1 so screen readers hear the new page.
  useEffect(() => {
    document.title = route.title;
    trackPage(path);
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    const h1 = main.current?.querySelector<HTMLElement>('h1');
    if (h1) { h1.tabIndex = -1; h1.focus(); }
  }, [path, route.title]);

  const { Page } = route;
  return (
    <AuthProvider>
      <a className="skip-link" href="#main">Skip to main content</a>
      <UpdateBanner appName={APP_NAME} />
      <header className="site-header compact tabs">
        <div className="wrap header-inner">
          <a className="site-name" href="/"><img className="site-logo" src="/logo-white.png" alt="" width="32" height="32" />{APP_NAME}</a>
          <nav aria-label="Main">
            <ul>
              {NAV.filter(([href]) => href !== '/feedback').map(([href, label]) => (
                <li key={href}><a href={href} aria-current={path === href ? 'page' : undefined}><NavIcon href={href} />{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="menu-wrap">
            <button type="button" className="menu-btn" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen((o) => !o)}>
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></svg>
              <span>Menu</span>
            </button>
            <div id="site-menu" className="menu-card" hidden={!menuOpen}>
              <ul>
                <li><a href="/feedback" aria-current={path === '/feedback' ? 'page' : undefined}><NavIcon href="/feedback" />Feedback</a></li>
              </ul>
              <div className="menu-extras"><InstallButton /><HeaderTip /></div>
            </div>
          </div>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="wrap">
        <Page key={path} />
      </main>
      <TeacherSlot path={path} />
      <Footer feedbackHref="/feedback" contactEmail={CONTACT_EMAIL || undefined} iosHint={isIos()} dedication="This app is dedicated to my sports massage anatomy teacher, the inimitable oracle of anatomy, Alice Grayson" />
    </AuthProvider>
  );
}
