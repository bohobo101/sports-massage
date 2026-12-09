import { useEffect, useState, type KeyboardEvent } from 'react';
import { useSettings } from '../settings';
import { BIARTICULAR_NOTE, MUSCLES, SHAPES, biarticularTag, shapeLabel, speechFor, type MuscleShape } from './muscles';

function speak(text: string): void {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB';
  synth.speak(u);
}

/**
 * Tap-to-identify diagram. Every muscle shape is a labelled button for screen readers and keyboards.
 * Highlights never rely on colour alone: stripes or dots (setting), outline weight and words.
 */
export default function BodyMap({ title = 'Front of the body, simplified' }: { title?: string }) {
  const s = useSettings();
  const [selected, setSelected] = useState<MuscleShape | null>(null);
  const opts = { biarticular: s.biarticular, dramaQueens: s.dramaQueens };

  useEffect(() => () => { window.speechSynthesis?.cancel(); }, []);

  const choose = (shape: MuscleShape) => {
    setSelected(shape);
    if (s.readAloud) speak(speechFor(shape, opts));
  };
  const onKey = (e: KeyboardEvent, shape: MuscleShape) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(shape); }
  };
  const facts = selected ? MUSCLES[selected.key] : null;

  return (
    <div className="body-map">
      <svg viewBox="0 0 300 420" role="group" aria-labelledby="body-map-title" className="body-map-svg" data-testid="body-map">
        <title id="body-map-title">{title}</title>
        <defs>
          <pattern id="pat-stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" className="pat-bg-selected" />
            <rect width="3" height="8" className="pat-fg-selected" />
          </pattern>
          <pattern id="pat-dots" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" className="pat-bg-flag" />
            <circle cx="4" cy="4" r="1.8" className="pat-fg-flag" />
          </pattern>
        </defs>
        {/* Body outline: decoration only */}
        <g aria-hidden="true" className="body-outline">
          <circle cx="150" cy="44" r="28" />
          <path d="M112 84 L188 84 L230 108 L258 200 L262 240 L240 244 L222 196 L204 140 L200 250 L196 400 L156 400 L150 280 L144 400 L104 400 L100 250 L96 140 L78 196 L60 244 L38 240 L42 200 L70 108 Z" />
        </g>
        {SHAPES.map((shape) => {
          const m = MUSCLES[shape.key];
          const isSel = selected?.id === shape.id;
          const isFlag = s.biarticular && m.biarticular;
          const cls = ['muscle', isSel && 'is-selected', isFlag && 'is-flagged'].filter(Boolean).join(' ');
          return (
            <path
              key={shape.id} id={shape.id} d={shape.d} className={cls}
              role="button" tabIndex={0} aria-label={shapeLabel(shape, opts)} aria-pressed={isSel}
              onClick={() => choose(shape)} onKeyDown={(e) => onKey(e, shape)}
            />
          );
        })}
      </svg>

      <div className="body-map-side">
        <div aria-live="polite" className="kit-card muscle-facts">
          {selected && facts ? (
            <>
              <h3>{shapeLabel(selected)}</h3>
              {s.biarticular && facts.biarticular && (
                <p className="flag-tag"><span className="flag-chip" aria-hidden="true" /> <span><strong>{biarticularTag(s.dramaQueens)}</strong>: crosses the {facts.joints}</span></p>
              )}
              <dl>
                <dt>Origin</dt><dd>{facts.origin}</dd>
                <dt>Insertion</dt><dd>{facts.insertion}</dd>
                <dt>Action</dt><dd>{facts.action}</dd>
              </dl>
              {!facts.reviewed && <p className="unreviewed">Not yet checked by a teacher</p>}
              <p className="sources">Source: {facts.sources.map((src) => (
                <a key={src.url} href={src.url} target="_blank" rel="noopener">{src.title}<span className="kit-sr-only"> (opens in a new tab)</span></a>
              ))}</p>
            </>
          ) : (
            <p>Tap or select a muscle to see its origin, insertion and action</p>
          )}
        </div>

        <ul className="map-key" aria-label="Key">
          <li><svg aria-hidden="true" width="40" height="24"><rect x="2" y="2" width="36" height="20" rx="4" className="muscle is-selected key-swatch" /></svg> Selected muscle{s.patterns ? ' (stripes)' : ''}</li>
          {s.biarticular && (
            <li><svg aria-hidden="true" width="40" height="24"><rect x="2" y="2" width="36" height="20" rx="4" className="muscle is-flagged key-swatch" /></svg> {s.dramaQueens ? 'Biarticular, the Maximum Melodrama' : 'Biarticular, crosses two joints'}{s.patterns ? ' (dots)' : ''}</li>
          )}
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-artery" /></svg> Artery: solid line</li>
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-vein" /></svg> Vein: dashed line</li>
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-nerve" /></svg> Nerve: dotted line</li>
        </ul>
        {s.biarticular && (
          <p className="flag-note">
            {s.dramaQueens && <>Why Maximum Melodrama? </>}{BIARTICULAR_NOTE.text}.{' '}
            <a href={BIARTICULAR_NOTE.source.url} target="_blank" rel="noopener">Source<span className="kit-sr-only">: {BIARTICULAR_NOTE.source.title} (opens in a new tab)</span></a>
            {!BIARTICULAR_NOTE.reviewed && <> <span className="unreviewed">Not yet checked by a teacher</span></>}
          </p>
        )}
      </div>
    </div>
  );
}
