import { useT } from '../i18n';
import { useEffect, useState } from 'react';
import { useAuth, type PersonRow } from '../auth';

/** Owner-only list of people who have signed in. Tapping a button adds or removes a superuser. Rules enforce who may do this. */
export default function Superusers() {
  const t = useT();
  const { ready, user, api } = useAuth();
  const [people, setPeople] = useState<PersonRow[] | null>(null);
  const [status, setStatus] = useState('');
  const [failed, setFailed] = useState(false);
  const owner = !!user?.owner;

  useEffect(() => {
    if (!owner) return;
    api.listPeople().then(setPeople, () => { setFailed(true); setStatus('Oops! The list did not load. Please try again.'); });
  }, [owner, api]);

  if (!ready) return <><h1>{t('Superusers')}</h1><p role="status">{t('Checking whether you’re signed in, please wait')}</p></>;
  if (!owner) return <><h1>{t('Superusers')}</h1><p>{t('This page is for the app’s owner only.')}</p><p><a href="/account">{t('Go to your account')}</a></p></>;

  async function toggle(p: PersonRow) {
    const label = p.name ?? p.email ?? 'this person';
    setStatus(`Saving, please wait`);
    try {
      await api.setSuperuser(p.uid, !p.superuser);
      setPeople((all) => all?.map((x) => (x.uid === p.uid ? { ...x, superuser: !p.superuser } : x)) ?? null);
      setStatus(p.superuser ? `${label} is no longer a superuser` : `${label} is now a superuser`);
    } catch {
      setStatus(`Oops! That did not save for ${label}. Please try again.`);
    }
  }

  return (
    <>
      <h1>{t('Superusers')}</h1>
      <p>{t('Superusers can leave teacher notes and read feedback. People appear here after they have signed in once.')}</p>
      <p role="status">{status}</p>
      {people === null && !failed && <p>{t('Loading, please wait')}</p>}
      {people?.length === 0 && <p>{t('Nobody has signed in yet')}</p>}
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 16 }}>
        {people?.map((p) => {
          const label = p.name ?? p.email ?? p.uid;
          return (
            <li key={p.uid} className="kit-card">
              <p><strong>{label}</strong>{p.name && p.email ? <><br />{p.email}</> : null}</p>
              <p>{p.superuser ? t('Superuser') : t('Not a superuser')}</p>
              <button type="button" className={p.superuser ? 'kit-btn' : 'kit-btn kit-primary'} onClick={() => void toggle(p)}>
                {p.superuser ? t('Remove {label} as a superuser', { label }) : t('Make {label} a superuser', { label })}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
