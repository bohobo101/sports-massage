import { describe, expect, it } from 'vitest';
import { canShowCard, emptyState, kofiUrl, RULES, tipPath, tipSpotFromPath } from '../src/kit-shared/lib/kofi';

const DAY = 86_400_000;
const NOW = Date.UTC(2026, 11, 8);

describe('Ko-fi card rules', () => {
  it('waits for 3 completed actions', () => {
    expect(canShowCard(emptyState(), 0, false, NOW)).toBe(false);
    expect(canShowCard(emptyState(), 2, false, NOW)).toBe(false);
    expect(canShowCard(emptyState(), 3, false, NOW)).toBe(true);
  });
  it('also shows after 15 minutes of active use, whichever comes first', () => {
    const m = 60_000;
    expect(canShowCard({ ...emptyState(), activeMs: 14 * m }, 0, false, NOW)).toBe(false);
    expect(canShowCard({ ...emptyState(), activeMs: 15 * m }, 0, false, NOW)).toBe(true);
  });
  it('shows at most once per session', () => {
    expect(canShowCard(emptyState(), 3, true, NOW)).toBe(false);
  });
  it('leaves at least 14 days between shows', () => {
    const s = { ...emptyState(), shows: 1, lastShownAt: NOW - 13 * DAY };
    expect(canShowCard(s, 3, false, NOW)).toBe(false);
    expect(canShowCard({ ...s, lastShownAt: NOW - 14 * DAY }, 3, false, NOW)).toBe(true);
  });
  it('stops after 5 shows', () => {
    expect(canShowCard({ ...emptyState(), shows: RULES.maxShows }, 3, false, NOW)).toBe(false);
  });
  it('stays silent for 60 days after a Ko-fi click', () => {
    const s = { ...emptyState(), lastClickAt: NOW - 59 * DAY };
    expect(canShowCard(s, 3, false, NOW)).toBe(false);
    expect(canShowCard({ ...s, lastClickAt: NOW - 60 * DAY }, 3, false, NOW)).toBe(true);
  });
  it('never shows again once donated', () => {
    expect(canShowCard({ ...emptyState(), donated: true }, 99, false, NOW)).toBe(false);
  });
  it('tags links with their placement', () => {
    expect(kofiUrl('footer')).toBe('https://ko-fi.com/afterdarkdesigns?ref=footer');
    expect(kofiUrl('win', 'https://ko-fi.com/x?a=1')).toBe('https://ko-fi.com/x?a=1&ref=win');
  });
});

describe('Ko-fi redirect pages', () => {
  it('builds /tip paths for each spot', () => {
    expect(tipPath('card')).toBe('/tip/card');
    expect(tipPath('support')).toBe('/tip/support');
  });
  it('reads the spot from a path, with or without a trailing slash', () => {
    expect(tipSpotFromPath('/tip/pill')).toBe('pill');
    expect(tipSpotFromPath('/tip/footer/')).toBe('footer');
    expect(tipSpotFromPath('/tip/other')).toBeNull();
    expect(tipSpotFromPath('/tips')).toBeNull();
    expect(tipSpotFromPath('/')).toBeNull();
  });
});
