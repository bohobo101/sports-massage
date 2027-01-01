import { STANDARD } from '../../lib/standard';
import Problem from '../kit-shared/components/Problem';

export default function NotFoundPage() {
  const t = STANDARD.notFound;
  return <Problem title={t.title} primary={{ label: t.action, href: '/' }} others={[{ label: STANDARD.next.lessons, href: '/lessons' }]}>{t.body}</Problem>;
}
