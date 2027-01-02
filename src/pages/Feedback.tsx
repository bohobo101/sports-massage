import { useT } from '../i18n';
import { useEffect, useState } from 'react';
import FeedbackForm from '../../components/FeedbackForm';
import OfflineNotice from '../../components/OfflineNotice';
import { useAuth } from '../auth';
import { CONTACT_EMAIL } from '../config';

/** Feedback needs the network, so show the offline notice instead of a form that cannot send (PLAYBOOK 5.15). */
function useOnline() {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down); };
  }, []);
  return online;
}

export default function Feedback() {
  const t = useT();
  const { user, api } = useAuth();
  const online = useOnline();
  return (
    <>
      <h1>{t('Send feedback')}</h1>
      {online
        ? <FeedbackForm uid={user?.uid} send={(d) => api.sendFeedback(d)} signInHref="/account" contactEmail={CONTACT_EMAIL || undefined} />
        : <OfflineNotice onRetry={() => window.location.reload()} />}
    </>
  );
}
