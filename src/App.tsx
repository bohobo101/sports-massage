import { useEffect, useRef, useState, type ComponentType } from 'react';
import CookieBar from '../components/CookieBar';
import Footer from '../components/Footer';
import { InstallButton, UpdateBanner } from '../components/UpdateBanner';
import { trackPage } from '../lib/analytics';
import { isIos } from '../lib/pwa';
import { AuthProvider } from './auth';
import { APP_NAME, CONTACT_EMAIL, GA_ID } from './config';
import { normalise, onLinkClick, usePath } from './router';
import Account from './pages/Account';
import Feedback from './pages/Feedback';
import Lessons from './pages/Lessons';
import Review from './pages/Review';
import { LessonRoute, lessonTitle } from './pages/Lesson';
import { lessonById } from './lessons';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Privacy from './pages/Privacy';
import Settings from './pages/Settings';

/** Every page has a unique title (PLAYBOOK section 15). */
export const ROUTES: Record<string, { title: string; Page: ComponentType }> = {
  '/': { title: APP_NAME, Page: Home },
  '/account': { title: `Your account | ${APP_NAME}`, Page: Account },
  '/feedback': { title: `Send feedback | ${APP_NAME}`, Page: Feedback },
  '/lessons': { title: `Lessons | ${APP_NAME}`, Page: Lessons },
  '/review': { title: `Questions to revisit | ${APP_NAME}`, Page: Review },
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
const NAV = [['/', 'Home'], ['/lessons', 'Lessons'], ['/settings', 'Settings'], ['/feedback', 'Feedback'], ['/account', 'Account']] as const;

export default function App() {
  const path = normalise(usePath());
  const route = ROUTES[path] ?? lessonRoute(path) ?? NOT_FOUND;
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const [cookieKey, setCookieKey] = useState(0);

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
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="site-name" href="/"><img className="site-logo" src="/logo.png" alt="A dancer in a blue floral pattern" width="30" height="40" />{APP_NAME}</a>
          <nav aria-label="Main">
            <ul>
              {NAV.map(([href, label]) => (
                <li key={href}><a href={href} aria-current={path === href ? 'page' : undefined}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <InstallButton />
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="wrap">
        <Page key={path} />
      </main>
      <Footer onChangeCookies={() => setCookieKey((k) => k + 1)} contactEmail={CONTACT_EMAIL || undefined} iosHint={isIos()} dedication="This app is dedicated to my sports massage anatomy teacher, the inimitable oracle of anatomy, Alice Grayson" />
      <CookieBar appName={APP_NAME} gaId={GA_ID} reopenKey={cookieKey} />
    </AuthProvider>
  );
}
