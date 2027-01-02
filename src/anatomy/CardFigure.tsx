import { useT } from '../i18n';
import { SHAPES, type MuscleShape } from './muscles';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Front figure for the muscle cards. Never shows a muscle's name.
 * Tap cards: every shape is a labelled button (side and region only).
 * Highlight cards: the lit shapes are marked with stripes, and a text line says where they are, so colour is never the only cue.
 */
export default function CardFigure({ regions, highlight, onTap, disabled }: {
  /** Region text for each muscle key, used as the button label */
  regions: Record<string, string>;
  highlight?: string[];
  onTap?: (shape: MuscleShape) => void;
  disabled?: boolean;
}) {
  const t = useT();
  return (
    <svg viewBox="0 0 640 1115" role="group" aria-label={t('Front of the body, simplified')} className="body-map-svg card-figure">
      <defs>
        <pattern id="card-stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" className="pat-bg-selected" />
          <rect width="3" height="8" className="pat-fg-selected" />
        </pattern>
      </defs>
      <image href="/anatomy/muscles-front.png" x="0" y="0" width="640" height="1115" preserveAspectRatio="xMidYMid meet" aria-hidden="true" />
      {SHAPES.map((shape) => {
        const lit = highlight?.includes(shape.id);
        const label = `${cap(shape.side)}, ${regions[shape.key]}`;
        if (onTap) {
          return (
            <path key={shape.id} d={shape.d} className="muscle" role="button" tabIndex={disabled ? -1 : 0}
              aria-label={label} aria-disabled={disabled || undefined}
              onClick={() => { if (!disabled) onTap(shape); }}
              onKeyDown={(e) => { if (!disabled && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onTap(shape); } }} />
          );
        }
        return <path key={shape.id} d={shape.d} className={lit ? 'muscle is-selected' : 'muscle'} aria-hidden="true" style={{ cursor: 'default' }} />;
      })}
    </svg>
  );
}
