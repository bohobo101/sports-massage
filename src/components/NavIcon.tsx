/** Hand-drawn line icons in the same wobbly style as the favourite heart. */
const PATHS = {
  favourite: 'M12.3 20.5C9.4 18.2 4.5 14.8 4.3 10C4.1 7 6.1 4.8 8.6 4.9C10.1 5 11.3 5.8 12.1 7C12.9 5.8 14.3 4.8 16 4.8C18.6 4.9 20.2 7 19.9 9.9C19.4 14.6 14.9 18 12.3 20.5Z',
  cards: 'M5.2 4.1C9.1 3.8 13.4 4 17.6 4.3C18 7.4 18.1 12.9 17.8 17.6C13.5 17.9 9 17.8 5.6 17.5C5.1 13.1 5 8.3 5.2 4.1Z M8.4 7.2C11.2 7.4 14.1 7.5 17.2 7.1M3.6 8.1C3.4 11.5 3.5 15.4 4 19.7C8 20.2 12.9 20.1 16.6 19.8',
  memory: 'M9.2 18.3H14.7M9.8 21.2H14.1M12.1 2.9C8.2 2.8 5.3 5.8 5.4 9.3C5.5 11.6 6.6 13.1 7.9 14.4C8.4 15 8.6 15.7 8.6 16.4V17.2C8.6 17.8 9.1 18.3 9.7 18.3H14.4C15 18.3 15.4 17.8 15.4 17.2V16.4C15.4 15.7 15.7 15 16.2 14.4C17.4 13.1 18.6 11.4 18.7 9.2C18.9 5.7 16 2.9 12.1 2.9Z',
} as const;

/** Decorative icon beside a link label. The words carry the meaning, so it is hidden from screen readers. */
export default function NavIcon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg className="kit-icon nav-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
