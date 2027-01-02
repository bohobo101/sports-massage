import { useT } from '../i18n';
import LessonsLoading from './LessonsLoading';
import { useLessonData, type LessonData } from '../lessons';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Lesson } from '../lessons/types';
import { PrintLesson } from './PrintLesson';

/** A tick box that can show "some ticked" (mixed) for a module with only some lessons chosen. */
function Tick({ label, checked, mixed, onChange }: { label: ReactNode; checked: boolean; mixed: boolean; onChange: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = mixed && !checked; }, [mixed, checked]);
  return (
    <label className="print-tick">
      <input ref={ref} type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

/** Pick lessons by module, then print them together (browser print; "Save as PDF" in the print window keeps a file). Works offline. */
export default function PrintChooser() {
  const data = useLessonData();
  return data ? <PrintChooserView {...data} /> : <LessonsLoading />;
}

function PrintChooserView({ LESSONS, MODULES }: LessonData) {
  const t = useT();
  const [picked, setPicked] = useState<Set<string>>(() => new Set());
  const [message, setMessage] = useState('');
  const [batch, setBatch] = useState<Lesson[] | null>(null);

  const toggleLessons = (ids: string[]) => setPicked((prev) => {
    const next = new Set(prev);
    const allIn = ids.every((id) => next.has(id));
    ids.forEach((id) => { if (allIn) next.delete(id); else next.add(id); });
    return next;
  });
  const selectAll = () => setPicked(new Set(LESSONS.map((l) => l.id)));
  const clearAll = () => setPicked(new Set());

  const print = () => {
    const chosen = LESSONS.filter((l) => picked.has(l.id));
    if (chosen.length === 0) { setMessage('Tick at least one lesson first.'); return; }
    setMessage(`Opening the print window for ${chosen.length} ${chosen.length === 1 ? 'lesson' : 'lessons'}.`);
    setBatch(chosen);
    document.body.classList.add('printing-batch');
    const done = () => {
      document.body.classList.remove('printing-batch');
      setBatch(null);
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.setTimeout(() => window.print(), 150);
  };

  const modules = MODULES.map((m) => ({ m, lessons: LESSONS.filter((l) => l.module === m.number) })).filter((x) => x.lessons.length > 0);

  return (
    <section className="kit-card" aria-labelledby="print-h">
      <h2 id="print-h">{t('Print or save lessons')}</h2>
      <p>{t('Tick the modules or lessons you want, then press Print selected lessons. In the print window, choose Save as PDF to keep a file. Answers to the checks are not printed.')}</p>
      <div className="print-tools">
        <button type="button" className="print-btn" onClick={selectAll}>{t('Select all')}</button>
        <button type="button" className="print-btn" onClick={clearAll}>{t('Clear all')}</button>
      </div>
      {modules.map(({ m, lessons }) => {
        const ids = lessons.map((l) => l.id);
        const count = ids.filter((id) => picked.has(id)).length;
        return (
          <fieldset key={m.number} className="print-module">
            <legend>
              <Tick label={t('Module {n}: {title}', { n: m.number, title: t(m.title) })} checked={count === ids.length} mixed={count > 0}
                onChange={() => toggleLessons(ids)} />
            </legend>
            <ul className="print-lessons">
              {lessons.map((l) => (
                <li key={l.id}>
                  <Tick label={`${l.code} ${l.title}`} checked={picked.has(l.id)} mixed={false}
                    onChange={() => toggleLessons([l.id])} />
                </li>
              ))}
            </ul>
          </fieldset>
        );
      })}
      <p><button type="button" className="print-btn print-btn-main" onClick={print}>{t('Print selected lessons')}</button></p>
      <p role="status" className="kit-hint">{message}</p>
      {batch && createPortal(
        <div className="print-batch">
          {batch.map((l) => <PrintLesson key={l.id} lesson={l} />)}
        </div>,
        document.body,
      )}
    </section>
  );
}
