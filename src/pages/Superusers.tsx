import { useEffect, useState } from 'react';
import { useAuth, type PersonRow } from '../auth';

/** Owner-only list of people who have signed in. Tapping a button adds or removes a superuser. Rules enforce who may do this. */
export default function Superusers() {
  const { ready, user, api } = useAuth();
  const [people, setPeople] = useState<PersonRow[] | null>(null);
  const [status, setStatus] = useState('');
  const [failed, setFailed] = useState(false);
  const owner = !!user?.owner;

  useEffect(() => {
    if (!owner) return;
    api.listPeople().then(setPeople, () => { setFailed(true); setStatus('Oops! The list did not load. Please try again.'); });
  }, [owner, api]);

  if (!ready) return <><h1>Superusers</h1><p role="status">Checking whether you’re signed in, please wait</p></>;
  if (!owner) return <><h1>Superusers</h1><p>This page is for the app’s owner only.</p><p><a href="/account">Go to your account</a></p></>;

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
      <h1>Superusers</h1>
      <p>Superusers can leave teacher notes and read feedback. People appear here after they have signed in once.</p>
      <p role="status">{status}</p>
      {people === null && !failed && <p>Loading, please wait</p>}
      {people?.length === 0 && <p>Nobody has signed in yet</p>}
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 16 }}>
        {people?.map((p) => {
          const label = p.name ?? p.email ?? p.uid;
          return (
            <li key={p.uid} className="kit-card">
              <p><strong>{label}</strong>{p.name && p.email ? <><br />{p.email}</> : null}</p>
              <p>{p.superuser ? 'Superuser' : 'Not a superuser'}</p>
              <button type="button" className={p.superuser ? 'kit-btn' : 'kit-btn kit-primary'} onClick={() => void toggle(p)}>
                {p.superuser ? `Remove ${label} as a superuser` : `Make ${label} a superuser`}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
