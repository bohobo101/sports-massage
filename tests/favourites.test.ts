import { describe, it, expect, beforeEach } from 'vitest';
import { readFavourites, toggleFavourite, resetFavouritesCache, sectionKey } from '../src/lessons/favourites';

describe('favourites', () => {
  beforeEach(() => { localStorage.clear(); resetFavouritesCache(); });

  it('adds then removes a lesson', () => {
    toggleFavourite('lessons', '2.1');
    expect(readFavourites().lessons).toEqual(['2.1']);
    toggleFavourite('lessons', '2.1');
    expect(readFavourites().lessons).toEqual([]);
  });

  it('keeps sections separate from lessons and survives a reload', () => {
    toggleFavourite('sections', sectionKey('2.1', 'intro'));
    resetFavouritesCache();
    expect(readFavourites()).toEqual({ lessons: [], sections: ['2.1#intro'] });
  });

  it('ignores a broken saved value', () => {
    localStorage.setItem('sm:favourites', '{not json');
    expect(readFavourites()).toEqual({ lessons: [], sections: [] });
  });
});
