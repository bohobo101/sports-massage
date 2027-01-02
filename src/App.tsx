import { useEffect, useRef, useSyncExternalStore, type ComponentType } from 'react';
import Footer from '../components/Footer';
import DeleteAccountPage from './pages/DeleteAccountPage';
import { UpdateBanner } from '../components/UpdateBanner';
import AppHeader, { TabBar, type MenuItem, type NavItem } from '../components/AppHeader';
import { pageTitle, STANDARD } from '../lib/standard';
import { tipPath, recordClick } from './kit-shared/lib/kofi';
import { trackEvent } from '../lib/analytics';
import { trackPage } from '../lib/analytics';
import { canInstall, install, isIos, subscribe } from '../lib/pwa';
import { AuthProvider, useAuth } from './auth';
import TeacherNote from '../components/TeacherNote';
import { useSettings } from './settings';
import { APP_NAME, CONTACT_EMAIL, CF_BEACON_TOKEN } from './config';
import { normalise, onLinkClick, usePath } from './router';
import Account from './pages/Account';
import Feedback from './pages/Feedback';
import Favourites from './pages/Favourites';
import Lessons from './pages/Lessons';
import CrashGuard from './kit-shared/components/CrashGuard';
import ModulePage from './pages/ModulePage';
import { moduleByNumber } from './lessons/groups';
import { lessonDataNow } from './lessons';
import Review from './pages/Review';
import Practise from './pages/Practise';
import MuscleCards from './pages/MuscleCards';
import Mnemonics from './pages/Mnemonics';
import MixUps from './pages/MixUps';
import { LessonRoute, lessonTitle } from './pages/Lesson';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Privacy from './pages/Privacy';
import Settings from './pages/Settings';
import { useT, LanguageAsk, ASK_HEADINGS } from './i18n';
import { useLang } from './kit-shared/components/Language';
import Superusers from './pages/Superusers';

/** Teacher feedback button: only rendered for superusers (`superusers/{uid}` in Firestore). */
function TeacherSlot({ path }: { path: string }) {
  const { user, api } = useAuth();
  const { teacherMode } = useSettings();
  if (!user?.teacher || !teacherMode) return null;
  const lessonId = path.startsWith('/lessons/') ? path.slice('/lessons/'.length) : undefined;
  return <TeacherNote page={path} lessonId={lessonId} uid={user.uid} send={(d) => api.sendTeacherNote(d)} />;
}

/** Every page has a unique title (PLAYBOOK section 15). */
export const ROUTES: Record<string, { title: string; Page: ComponentType }> = {
  '/': { title: `Home: ${APP_NAME}`, Page: Home },
  '/account': { title: `Your account: ${APP_NAME}`, Page: Account },
  '/favourites': { title: `Favourites: ${APP_NAME}`, Page: Favourites },
  '/delete-account': { title: `Delete your account: ${APP_NAME}`, Page: DeleteAccountPage },
  '/feedback': { title: `Send feedback: ${APP_NAME}`, Page: Feedback },
  '/lessons': { title: `Lessons: ${APP_NAME}`, Page: Lessons },
  '/practise': { title: `Practise: ${APP_NAME}`, Page: Practise },
  '/review': { title: `Questions to revisit: ${APP_NAME}`, Page: Review },
  '/muscle-cards': { title: `Muscle cards: ${APP_NAME}`, Page: MuscleCards },
  '/mnemonics': { title: `Memory aids: ${APP_NAME}`, Page: Mnemonics },
  '/mix-ups': { title: `Common mix-ups: ${APP_NAME}`, Page: MixUps },
  '/privacy': { title: `Privacy notice: ${APP_NAME}`, Page: Privacy },
  '/settings': { title: `Settings: ${APP_NAME}`, Page: Settings },
  '/superusers': { title: `Superusers: ${APP_NAME}`, Page: Superusers },
};
const NOT_FOUND = { title: pageTitle('Page not found', APP_NAME), Page: NotFound };

/** /lessons/<id> routes: one page component, a title from the lesson itself. */
function lessonRoute(path: string): { title: string; Page: ComponentType } | undefined {
  if (!path.startsWith('/lessons/')) return undefined;
  // The lesson text loads on demand: until it has, the page sets the real title itself.
  const data = lessonDataNow();
  if (!data) return { title: pageTitle('Lesson', APP_NAME), Page: LessonRoute };
  const lesson = data.LESSONS.find((l) => l.id === path.slice('/lessons/'.length));
  return lesson ? { title: lessonTitle(lesson), Page: LessonRoute } : undefined;
}
/** /modules/<number> routes: one page per module. */
function moduleRoute(path: string): { title: string; Page: ComponentType } | undefined {
  if (!path.startsWith('/modules/')) return undefined;
  const data = lessonDataNow();
  if (!data) return { title: pageTitle('Module', APP_NAME), Page: ModulePage };
  const m = moduleByNumber(Number(path.slice('/modules/'.length)), data.MODULES);
  return m && { title: pageTitle(m.title, APP_NAME), Page: ModulePage };
}
const TABS = [['/', 'Home', 'home'], ['/lessons', 'Lessons', 'book'], ['/practise', 'Practise', 'check'], ['/settings', 'Settings', 'tune'], ['/account', 'Account', 'person']] as const;

export default function App() {
  const t = useT();
  const lang = useLang();
  const path = normalise(usePath());
  const route = ROUTES[path] ?? lessonRoute(path) ?? moduleRoute(path) ?? NOT_FOUND;
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    document.addEventListener('click', onLinkClick);
    return () => document.removeEventListener('click', onLinkClick);
  }, []);

  // On route change: new title, page view (only sent after consent), and focus the h1 so screen readers hear the new page.
  useEffect(() => {
    // Lesson and module pages set their own title once the text has loaded, in the learner's language.
    if (lang === 'en') document.title = route.title;
    else if (!/^\/(lessons|modules)\//.test(path)) document.title = `${t(route.title.split(': ')[0])}: ${APP_NAME}`;
    trackPage(path);
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    const h1 = main.current?.querySelector<HTMLElement>('h1');
    if (h1) { h1.tabIndex = -1; h1.focus(); }
  }, [path, route.title, lang]);

  const canInst = useSyncExternalStore(subscribe, canInstall, () => false);
  const tabs: NavItem[] = TABS.map(([href, label, icon]) => ({ href, label: t(label), icon, current: path === href || (href === '/lessons' && /^\/(lessons|modules)\//.test(path)) }));
  const menuItems: MenuItem[] = [
    { label: t('Common mix-ups'), icon: 'memory', href: '/mix-ups' },
    { label: t('Feedback'), icon: 'feedback', href: '/feedback' },
    ...(canInst ? [{ label: t('Install app'), icon: 'install', onClick: () => void install() } as MenuItem] : []),
    { label: t('Privacy'), icon: 'lock', href: '/privacy' },
  ];
  useEffect(() => { document.body.classList.add('kit-has-tabs'); }, []);
  const { Page } = route;
  return (
    <AuthProvider>
      <a className="skip-link" href="#main">{t('Skip to main content')}</a>
      <UpdateBanner appName={APP_NAME} />
      <AppHeader appName={APP_NAME} logoSrc="/logo-white.png" tabs={tabs} menuItems={menuItems}
        tip={{ href: tipPath('menu'), onClick: () => { recordClick(); trackEvent('kofi_click', { placement: 'menu' }); } }} />
      <main id="main" ref={main} tabIndex={-1} className="wrap">
        <LanguageAsk headings={ASK_HEADINGS} />
        <CrashGuard key={path} title={STANDARD.crash.title} body={`${STANDARD.crash.saved} ${STANDARD.crash.body}`} action={STANDARD.crash.action}
          others={[{ label: t('All lessons'), href: '/lessons' }, { label: t('Home'), href: '/' }, { label: STANDARD.crash.tell, href: '/feedback' }]}><Page /></CrashGuard>
      </main>
      <TabBar tabs={tabs} />
      <TeacherSlot path={path} />
      <Footer feedbackHref="/feedback" contactEmail={CONTACT_EMAIL || undefined} iosHint={isIos()} credits={<p>This app is dedicated to my sports massage anatomy teacher, the inimitable oracle of anatomy, Alice Grayson</p>} />
    </AuthProvider>
  );
}
