import BodyMap from '../anatomy/BodyMap';
import { useAuth } from '../auth';
import { useState } from 'react';
import { updateSettings, useSettings, type Settings as S } from '../settings';
import { useLearning } from '../lessons/store';
import { buildProgressPdf, progressLines, ukDate } from '../lessons/progressPdf';
import { APP_NAME } from '../config';
import PrintChooser from '../components/PrintChooser';
import { loadLessonData } from '../lessons';
import { useT, LanguageChoice } from '../i18n';

/** Saves a progress PDF to this device. Nothing is sent anywhere; the learner shares the file with their teacher. */
function ProgressReport() {
  const t = useT();
  const { quizzes } = useLearning();
  const [message, setMessage] = useState('');
  const download = async () => {
    // The lesson text loads only now, when the learner asks for the report.
    const { LESSONS, MODULES } = await loadLessonData();
    const bytes = buildProgressPdf(progressLines(LESSONS, quizzes, ukDate(), MODULES));
    const url = URL.createObjectURL(new Blob([Uint8Array.from(bytes)], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${APP_NAME.replace(/\s+/g, '-').toLowerCase()}-progress.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Your progress PDF has been downloaded to this device.');
  };
  return (
    <section className="kit-card" aria-labelledby="progress-h">
      <h2 id="progress-h">{t('Progress report')}</h2>
      <p>{t('Download a plain PDF listing each lesson, whether you have passed its check, and your score. Share it with your teacher.')}</p>
      <button type="button" className="vote-btn" onClick={download}>{t('Download progress PDF')}</button>
      <p role="status" className="kit-hint">{message && t(message)}</p>
    </section>
  );
}

/** On-off switch: label on the left, state in words (PLAYBOOK section 17). The state word is visible but not part of the name. */
function Switch({ id, label, hint, setting }: { id: string; label: string; hint: string; setting: keyof S }) {
  const t = useT();
  const s = useSettings();
  const on = s[setting];
  return (
    <div className="setting">
      <button type="button" role="switch" id={id} aria-checked={on} aria-describedby={`${id}-hint`}
        className="switch" onClick={() => updateSettings({ [setting]: !on })}>
        <span className="switch-label">{label}</span>
        <span className="switch-state" aria-hidden="true"><span className="switch-track" />{on ? t('On') : t('Off')}</span>
      </button>
      <p id={`${id}-hint`} className="kit-hint">{hint}</p>
    </div>
  );
}

export default function Settings() {
  const t = useT();
  const { user } = useAuth();
  return (
    <>
      <h1>{t('Settings')}</h1>
      <div className="card"><LanguageChoice legend={t('Language')} name="lang" /></div>
      <p className="lead">{t('Make the app easier to read and use. Changes save on this device straight away')}</p>

      {user?.teacher && (
        <section className="kit-card" aria-labelledby="teacher-h">
          <h2 id="teacher-h">{t('Teacher')}</h2>
          <Switch id="set-teacher-mode" setting="teacherMode" label={t('View in teacher mode')}
            hint={t('Shows the purple Teacher feedback button on every page. Turn it off to see the app as a learner does')} />
        </section>
      )}

      <section className="kit-card" aria-labelledby="read-h">
        <h2 id="read-h">{t('Reading')}</h2>
        <Switch id="set-dyslexia" setting="dyslexia" label={t('Dyslexia-friendly text')}
          hint={t('Uses the Atkinson Hyperlegible font and wider spacing between letters and words')} />
        <Switch id="set-read-aloud" setting="readAloud" label={t('Read muscle facts aloud')}
          hint={t('When you tap a muscle, your device reads its name, origin, insertion and action. Screen readers read them anyway, so leave this off if you use one')} />
      </section>

      <section className="kit-card" aria-labelledby="diagram-h">
        <h2 id="diagram-h">{t('Diagrams')}</h2>
        <p>{t('Highlighted muscles always get stripes or dots as well as colour, so you can spot them with any kind of colour vision.')}</p>
        <p>{t('Muscles that cross two joints are always marked as biarticular, with the nickname attention-seeker to help you remember them. These are often strained, so they matter in sports massage.')}</p>
        <p>{t('Every muscle in a diagram has a name that screen readers announce, such as ‘Left biceps brachii, anterior view’.')}</p>
      </section>

      <ProgressReport />

      <PrintChooser />

      <section aria-labelledby="preview-h">
        <h2 id="preview-h">{t('Preview')}</h2>
        <p>{t('A simplified diagram so you can try your settings. It isn’t drawn to scale')}</p>
        <BodyMap />
      </section>
    </>
  );
}
