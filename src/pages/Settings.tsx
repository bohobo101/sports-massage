import BodyMap from '../anatomy/BodyMap';
import { useAuth } from '../auth';
import { updateSettings, useSettings, type Settings as S } from '../settings';

/** On-off switch: label on the left, state in words (PLAYBOOK section 17). The state word is visible but not part of the name. */
function Switch({ id, label, hint, setting }: { id: string; label: string; hint: string; setting: keyof S }) {
  const s = useSettings();
  const on = s[setting];
  return (
    <div className="setting">
      <button type="button" role="switch" id={id} aria-checked={on} aria-describedby={`${id}-hint`}
        className="switch" onClick={() => updateSettings({ [setting]: !on })}>
        <span className="switch-label">{label}</span>
        <span className="switch-state" aria-hidden="true"><span className="switch-track" />{on ? 'On' : 'Off'}</span>
      </button>
      <p id={`${id}-hint`} className="kit-hint">{hint}</p>
    </div>
  );
}

export default function Settings() {
  const { user } = useAuth();
  return (
    <>
      <h1>Settings</h1>
      <p className="lead">Make the app easier to read and use. Changes save on this device straight away</p>

      {user?.teacher && (
        <section className="kit-card" aria-labelledby="teacher-h">
          <h2 id="teacher-h">Teacher</h2>
          <Switch id="set-teacher-mode" setting="teacherMode" label="View in teacher mode"
            hint="Shows the purple Teacher feedback button on every page. Turn it off to see the app as a learner does" />
        </section>
      )}

      <section className="kit-card" aria-labelledby="read-h">
        <h2 id="read-h">Reading</h2>
        <Switch id="set-dyslexia" setting="dyslexia" label="Dyslexia-friendly text"
          hint="Uses the Atkinson Hyperlegible font and wider spacing between letters and words" />
        <Switch id="set-read-aloud" setting="readAloud" label="Read muscle facts aloud"
          hint="When you tap a muscle, your device reads its name, origin, insertion and action. Screen readers read them anyway, so leave this off if you use one" />
      </section>

      <section className="kit-card" aria-labelledby="diagram-h">
        <h2 id="diagram-h">Diagrams</h2>
        <p>Highlighted muscles always get stripes or dots as well as colour, so you can spot them with any kind of colour vision.</p>
        <p>Muscles that cross two joints are always marked as biarticular, with the nickname attention-seeker to help you remember them. These are often strained, so they matter in sports massage.</p>
        <p>Every muscle in a diagram has a name that screen readers announce, such as ‘Left biceps brachii, anterior view’.</p>
      </section>

      <section aria-labelledby="preview-h">
        <h2 id="preview-h">Preview</h2>
        <p>A simplified diagram so you can try your settings. It is not drawn to scale</p>
        <BodyMap />
      </section>
    </>
  );
}
