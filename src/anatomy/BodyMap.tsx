import { useEffect, useState, type KeyboardEvent } from 'react';
import { useSettings } from '../settings';
import { BIARTICULAR_NOTE, MUSCLES, SHAPES, biarticularTag, shapeLabel, speechFor, type MuscleShape } from './muscles';

type FigureView = 'front' | 'back';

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
export default function BodyMap({ title: frontTitle = 'Front of the body, simplified' }: { title?: string }) {
  const s = useSettings();
  const [selected, setSelected] = useState<MuscleShape | null>(null);
  const [view, setView] = useState<FigureView>('front');
  const title = view === 'front' ? frontTitle : 'Back of the body, simplified';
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
  const showView = (next: FigureView) => { setView(next); setSelected(null); };

  return (
    <div className="body-map">
      <div className="body-map-figure">
      <div className="view-toggle" role="group" aria-label="Choose view">
        <button type="button" aria-pressed={view === 'front'} onClick={() => showView('front')}>Front view</button>
        <button type="button" aria-pressed={view === 'back'} onClick={() => showView('back')}>Back view</button>
      </div>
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
        {/* Body outline and details: decoration only */}
        <g aria-hidden="true" className="body-outline">
          <circle cx="150" cy="44" r="28" />
          <path d="M112 84 L188 84 L230 108 L258 200 L262 240 L240 244 L222 196 L204 140 L200 250 L196 400 L156 400 L150 280 L144 400 L104 400 L100 250 L96 140 L78 196 L60 244 L38 240 L42 200 L70 108 Z" />
          {/* Hands with thumbs, palms facing forward */}
          <path className="body-detail-fill" d="M38 240 L60 244 L66 262 C68 276 60 286 50 284 C40 282 34 272 34 258 Z" />
          <path className="body-detail-fill" d="M262 240 L240 244 L234 262 C232 276 240 286 250 284 C260 282 266 272 266 258 Z" />
          <path className="body-detail-fill" d="M38 256 C30 252 24 246 22 238 C26 234 32 238 38 246 Z" />
          <path className="body-detail-fill" d="M262 256 C270 252 276 246 278 238 C274 234 268 238 262 246 Z" />
          {view === 'front' ? (
            <g className="body-detail">
              {/* Face */}
              <circle cx="140" cy="40" r="2.5" className="body-dot" />
              <circle cx="160" cy="40" r="2.5" className="body-dot" />
              <path d="M150 46 L147 56 L153 56" />
              <path d="M141 64 Q150 70 159 64" />
              {/* Chest (pectoral outline, decoration) */}
              <path d="M150 118 C132 108 112 116 110 140 C124 148 142 144 150 134" />
              <path d="M150 118 C168 108 188 116 190 140 C176 148 158 144 150 134" />
            </g>
          ) : (
            <g className="body-detail">
              {/* Hair and ponytail, tied at the back of the head */}
              <path className="body-detail-fill" d="M122 46 C122 14 178 14 178 46 C170 30 132 30 122 46 Z" />
              <path d="M150 66 C172 70 184 96 178 124 C176 136 170 146 166 154 C164 140 166 126 162 112 C158 96 152 82 150 70 Z" className="body-detail-fill" />
              <circle cx="150" cy="68" r="4" className="body-dot" />
              {/* Shoulder blades */}
              <path d="M124 132 C112 140 108 166 114 186 C122 196 136 192 142 178 C146 162 140 140 124 132 Z" />
              <path d="M176 132 C188 140 192 166 186 186 C178 196 164 192 158 178 C154 162 160 140 176 132 Z" />
              {/* Spine */}
              <path d="M150 100 L150 230" className="body-spine" />
            </g>
          )}
        </g>
        {view === 'front' && SHAPES.map((shape) => {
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
      </div>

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
            <p>{view === 'front' ? 'Tap or select a muscle to see its origin, insertion and action' : 'Muscle highlights are on the front view only in this preview'}</p>
          )}
        </div>

        {view === 'front' && <ul className="map-key" aria-label="Key">
          <li><svg aria-hidden="true" width="40" height="24"><rect x="2" y="2" width="36" height="20" rx="4" className="muscle is-selected key-swatch" /></svg> Selected muscle{s.patterns ? ' (stripes)' : ''}</li>
          {s.biarticular && (
            <li><svg aria-hidden="true" width="40" height="24"><rect x="2" y="2" width="36" height="20" rx="4" className="muscle is-flagged key-swatch" /></svg> {s.dramaQueens ? 'Biarticular, the drama queens' : 'Biarticular, crosses two joints'}{s.patterns ? ' (dots)' : ''}</li>
          )}
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-artery" /></svg> Artery: solid line</li>
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-vein" /></svg> Vein: dashed line</li>
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-nerve" /></svg> Nerve: dotted line</li>
        </ul>}
        {view === 'front' && s.biarticular && (
          <p className="flag-note">
            {s.dramaQueens && <>Why drama queens? </>}{BIARTICULAR_NOTE.text}.{' '}
            <a href={BIARTICULAR_NOTE.source.url} target="_blank" rel="noopener">Source<span className="kit-sr-only">: {BIARTICULAR_NOTE.source.title} (opens in a new tab)</span></a>
            {!BIARTICULAR_NOTE.reviewed && <> <span className="unreviewed">Not yet checked by a teacher</span></>}
          </p>
        )}
      </div>
    </div>
  );
}
