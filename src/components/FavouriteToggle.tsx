import { useT } from '../i18n';
import { toggleFavourite, useFavourites, type FavouriteKind } from '../lessons/favourites';

/** Filled heart when saved, outlined when not. Label stays constant; state is in aria-pressed. */
export default function FavouriteToggle({ kind, id, label }: { kind: FavouriteKind; id: string; label: string }) {
  const t = useT();
  const favourites = useFavourites();
  const on = favourites[kind].includes(id);
  return (
    <button type="button" className="fav-toggle" aria-pressed={on} aria-label={t('Favourite, {label}', { label })}
      onClick={() => toggleFavourite(kind, id)}>
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
        <path d="M12.3 20.5C9.4 18.2 4.5 14.8 4.3 10C4.1 7 6.1 4.8 8.6 4.9C10.1 5 11.3 5.8 12.1 7C12.9 5.8 14.3 4.8 16 4.8C18.6 4.9 20.2 7 19.9 9.9C19.4 14.6 14.9 18 12.3 20.5Z"
          fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </button>
  );
}
