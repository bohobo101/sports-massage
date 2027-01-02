import { useT } from '../i18n';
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
export default function BodyMap({ title: frontTitle }: { title?: string }) {
  const s = useSettings();
  const t = useT();
  const [selected, setSelected] = useState<MuscleShape | null>(null);
  const [view, setView] = useState<FigureView>('front');
  const title = view === 'front' ? frontTitle ?? t('Front of the body, simplified') : t('Back of the body, simplified');
  const opts = { biarticular: true };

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
      <div className="view-toggle" role="group" aria-label={t('Choose view')}>
        <button type="button" aria-pressed={view === 'front'} onClick={() => showView('front')}>{t('Front view')}</button>
        <button type="button" aria-pressed={view === 'back'} onClick={() => showView('back')}>{t('Back view')}</button>
      </div>
      <svg viewBox={view === 'front' ? '0 0 640 1115' : '0 0 300 420'} role="group" aria-labelledby="body-map-title" className="body-map-svg" data-testid="body-map">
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
        {view === 'front' && (
          <image href="/anatomy/muscles-front.png" x="0" y="0" width="640" height="1115" preserveAspectRatio="xMidYMid meet" aria-hidden="true" />
        )}
        {/* Body outline and details: decoration only (back view) */}
        {(view as FigureView) === 'back' && (
        <g aria-hidden="true" className="body-outline">
          <path className="body-detail-fill" d="M138 56 L138 84 Q150 92 162 84 L162 56 Z" />
          <circle cx="150" cy="44" r="28" />
          <path d="M118 84 L182 84 C 202 90 218 100 230 112 C 248 130 258 166 258 200 C 258 214 260 230 262 240 L 242 246 C 236 228 226 212 220 196 C 212 172 206 152 204 138 C 202 170 200 210 198 250 C 198 310 196 350 196 400 L 156 400 L 150 280 L 144 400 L 104 400 C 104 350 102 310 102 250 C 100 210 98 170 96 138 C 94 152 88 172 80 196 C 74 212 64 228 58 246 L 38 240 C 40 230 42 214 42 200 C 42 166 52 130 70 112 C 82 100 98 90 118 84 Z" />
          {/* Hands with thumbs, palms facing forward */}
          <path className="body-detail-fill" d="M38 240 L60 244 C64 256 66 270 62 278 C58 288 44 290 38 280 C32 270 34 252 38 240 Z" />
          <path className="body-detail-fill" d="M262 240 L240 244 C236 256 234 270 238 278 C242 288 256 290 262 280 C268 270 266 252 262 240 Z" />
          <path className="body-detail-fill" d="M38 252 C30 248 24 244 20 236 C26 232 34 238 40 246 Z" />
          <path className="body-detail-fill" d="M262 252 C270 248 276 244 280 236 C274 232 266 238 260 246 Z" />
          {/* Muscle-chart colours for the front (decoration only, not tappable, no facts yet) */}
          {view === 'front' && (
            <g aria-hidden="true" className="body-colour">
              <path className="colour-pec" d="M150 116 C132 106 110 112 104 136 C102 148 110 160 128 162 C138 162 146 152 150 140 Z" />
              <path className="colour-pec" d="M 150 116 C 168 106 190 112 196 136 C 198 148 190 160 172 162 C 162 162 154 152 150 140Z" />
              <path className="colour-delt" d="M106 118 C94 124 84 140 84 162 C86 176 96 180 104 170 C110 156 114 138 106 118 Z" />
              <path className="colour-delt" d="M 194 118 C 206 124 216 140 216 162 C 214 176 204 180 196 170 C 190 156 186 138 194 118Z" />
              <path className="colour-obl" d="M124 166 C116 176 114 200 116 224 C124 230 132 228 134 222 L134 170 Z" />
              <path className="colour-obl" d="M 176 166 C 184 176 186 200 184 224 C 176 230 168 228 166 222 L 166 170Z" />
              <path className="colour-abs" d="M134 170 C138 164 162 164 166 170 L168 226 C160 232 140 232 132 226 Z" />
              <path className="colour-line" d="M150 170 L150 230 M132 196 L168 196 M132 212 L168 212" />
            </g>
          )}
          {view === 'front' ? (
            <g className="body-detail">
              {/* Face */}
              <circle cx="140" cy="40" r="2.5" className="body-dot" />
              <circle cx="160" cy="40" r="2.5" className="body-dot" />
              <path d="M150 46 L147 56 L153 56" />
              <path d="M141 64 Q150 70 159 64" />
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
        )}
        {view === 'front' && SHAPES.map((shape) => {
          const m = MUSCLES[shape.key];
          const isSel = selected?.id === shape.id;
          const isFlag = m.biarticular;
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
      {view === 'front' && (
        <p className="image-credit">
          {t('Figure adapted from')} <a href="https://commons.wikimedia.org/wiki/File:Muscles_front_and_back.svg" target="_blank" rel="noopener">Muscles front and back, by OpenStax, Tomáš Kebert and umimeto.org<span className="kit-sr-only"> {t('(opens in a new tab)')}</span></a>, {t('licensed')} <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0<span className="kit-sr-only"> {t('(opens in a new tab)')}</span></a>. {t('Cropped to the front view, with tap areas added.')}
        </p>
      )}
      </div>

      <div className="body-map-side">
        <div aria-live="polite" className="kit-card muscle-facts">
          {selected && facts ? (
            <>
              <h3>{shapeLabel(selected)}</h3>
              {facts.biarticular && (
                <p className="flag-tag"><span className="flag-chip" aria-hidden="true" /> <span><strong>{biarticularTag}</strong>: {t('crosses the')} <span lang="en">{facts.joints}</span></span></p>
              )}
              <dl>
                <dt>{t('Origin')}</dt><dd lang="en">{facts.origin}</dd>
                <dt>{t('Insertion')}</dt><dd lang="en">{facts.insertion}</dd>
                <dt>{t('Action')}</dt><dd lang="en">{facts.action}</dd>
              </dl>
              {!facts.reviewed && <p className="unreviewed">{t('Not yet checked by a teacher')}</p>}
              <p className="sources">{t('Source:')} {facts.sources.map((src) => (
                <a key={src.url} href={src.url} target="_blank" rel="noopener">{src.title}<span className="kit-sr-only"> {t('(opens in a new tab)')}</span></a>
              ))}</p>
            </>
          ) : (
            <p>{view === 'front' ? t('Tap or select a muscle to see its origin, insertion and action') : t('Muscle highlights are on the front view only in this preview')}</p>
          )}
        </div>

        {view === 'front' && <ul className="map-key" aria-label={t('Key')}>
          <li><svg aria-hidden="true" width="40" height="24"><rect x="2" y="2" width="36" height="20" rx="4" className="muscle is-selected key-swatch" /></svg> {t('Selected muscle (stripes)')}</li>
          <li><svg aria-hidden="true" width="40" height="24"><rect x="2" y="2" width="36" height="20" rx="4" className="muscle is-flagged key-swatch" /></svg> {t('Biarticular, the Drama Llama (dots)')}</li>
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-artery" /></svg> {t('Artery: solid line')}</li>
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-vein" /></svg> {t('Vein: dashed line')}</li>
          <li><svg aria-hidden="true" width="40" height="24"><line x1="2" y1="12" x2="38" y2="12" className="line-nerve" /></svg> {t('Nerve: dotted line')}</li>
        </ul>}
        {view === 'front' && (
          <p className="flag-note">
            {t('Why Drama Llama?')} <span lang="en">{BIARTICULAR_NOTE.text}.</span>{' '}
            <a href={BIARTICULAR_NOTE.source.url} target="_blank" rel="noopener">{t('Source')}<span className="kit-sr-only">: {BIARTICULAR_NOTE.source.title} {t('(opens in a new tab)')}</span></a>
            {!BIARTICULAR_NOTE.reviewed && <> <span className="unreviewed">{t('Not yet checked by a teacher')}</span></>}
          </p>
        )}
      </div>
    </div>
  );
}
