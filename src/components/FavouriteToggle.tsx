import { toggleFavourite, useFavourites, type FavouriteKind } from '../lessons/favourites';

/** Filled heart when saved, outlined when not. Label stays constant; state is in aria-pressed. */
export default function FavouriteToggle({ kind, id, label }: { kind: FavouriteKind; id: string; label: string }) {
  const favourites = useFavourites();
  const on = favourites[kind].includes(id);
  return (
    <button type="button" className="fav-toggle" aria-pressed={on} aria-label={`Favourite, ${label}`}
      onClick={() => toggleFavourite(kind, id)}>
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
        <path d="M12.4 20.6C9.6 18.3 4.6 14.9 4.3 10.1C4.1 7.2 6.2 4.9 8.7 5C10.2 5.1 11.4 5.9 12.2 7.2C13 5.8 14.4 4.7 16.1 4.8C18.7 4.9 20.2 7.1 19.9 9.9C19.4 14.6 14.9 18.1 12.4 20.6Z"
          fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </button>
  );
}
