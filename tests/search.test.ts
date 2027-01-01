import { describe, expect, it } from 'vitest';
import { loadLessonData } from '../src/lessons';
const { MODULES } = await loadLessonData();
import { GROUPS } from '../src/lessons/groups';
import { MODULE_ICONS } from '../src/lessons/module-icons';
import { searchLessons } from '../src/lessons/search';

describe('Lessons page', () => {
  it('puts every module in one group, once, with its own icon', () => {
    const grouped = GROUPS.flatMap((g) => g.modules).sort((a, b) => a - b);
    expect(grouped).toEqual(MODULES.map((m) => m.number).sort((a, b) => a - b));
    expect(new Set(grouped.map((n) => MODULE_ICONS[n])).size).toBe(grouped.length);
  });
  it('finds lessons by title first, then by text', () => {
    expect(searchLessons('anatomical position')[0].lesson.id).toBe('m1-l1-anatomical-position');
    expect(searchLessons('PSOAS').length).toBeGreaterThan(0);
    expect(searchLessons('zzzz')).toEqual([]);
    expect(searchLessons(' ')).toEqual([]);
  });
});
