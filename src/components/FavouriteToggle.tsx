import { toggleFavourite, useFavourites, type FavouriteKind } from '../lessons/favourites';

/** Filled heart when saved, outlined when not. Label stays constant; state is in aria-pressed. */
export default function FavouriteToggle({ kind, id, label }: { kind: FavouriteKind; id: string; label: string }) {
  const favourites = useFavourites();
  const on = favourites[kind].includes(id);
  return (
    <button type="button" className="fav-toggle" aria-pressed={on} aria-label={`Favourite, ${label}`}
      onClick={() => toggleFavourite(kind, id)}>
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
        <path d="M12 21s-7.5-4.6-9.5-9.1C1 9 2.6 6 5.6 6c1.8 0 3.1 1 3.9 2.2C10.3 7 11.6 6 13.4 6c3 0 4.6 3 3.1 5.9C18.5 16.4 12 21 12 21z"
          fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
