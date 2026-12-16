import { describe, expect, it } from 'vitest';
import { allMuscleCards, buildCards, isMuscleCardId, type CardKind } from '../src/anatomy/cards';
import { MNEMONICS } from '../src/anatomy/mnemonics';
import { MUSCLES } from '../src/anatomy/muscles';
import { dueQuestionIds } from '../src/lessons/review';
import { gradeCard } from '../src/lessons/srs';
import { pickSession } from '../src/pages/MuscleCards';

const cards = allMuscleCards();

describe('muscle cards', () => {
  it('makes all six card types for every muscle', () => {
    for (const m of Object.values(MUSCLES)) {
      const kinds = new Set<CardKind>(buildCards(m).map((c) => c.kind));
      const expected: CardKind[] = ['tap', 'occlusion', 'cloze', 'landmark', 'vignette'];
      // Vastus lateralis shares its action words with rectus femoris, so it has no action card
      if (m.key !== 'vastus-lateralis') expected.push('action');
      expect([...kinds].sort()).toEqual(expected.sort());
    }
  });

  it('has unique ids that cannot clash with lesson questions', () => {
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
    expect(cards.every((c) => isMuscleCardId(c.id))).toBe(true);
  });

  it('keeps one right answer, no repeats and a valid answer index', () => {
    for (const c of cards) {
      expect(new Set(c.options).size, c.id).toBe(c.options.length);
      expect(c.options.length, c.id).toBeGreaterThanOrEqual(2);
      expect(c.answer, c.id).toBeGreaterThanOrEqual(0);
      expect(c.answer, c.id).toBeLessThan(c.options.length);
    }
  });

  it('never gives a wrong option that is also right', () => {
    const rf = cards.find((c) => c.id === 'muscle:rectus-femoris:cloze-origin');
    expect(rf?.options[rf.answer]).toBe('anterior inferior iliac spine');
    const bi = cards.find((c) => c.id === 'muscle:biceps-brachii:cloze-origin');
    expect(bi?.options).not.toContain('coracoid process');
  });

  it('skips cards that would have two right answers', () => {
    expect(cards.some((c) => c.id === 'muscle:vastus-lateralis:action')).toBe(false);
    expect(cards.some((c) => c.id.startsWith('muscle:rectus-femoris:landmark-tibial'))).toBe(false);
  });

  it('has sources and an explanation on every card, and no em dashes', () => {
    for (const c of cards) {
      expect(c.sources.length, c.id).toBeGreaterThan(0);
      expect(c.explanation.length, c.id).toBeGreaterThan(0);
      expect(`${c.prompt} ${c.explanation} ${c.options.join(' ')}`.includes('—'), c.id).toBe(false);
    }
  });

  it('never names the muscle in the tap, highlight or vignette prompts', () => {
    for (const c of cards.filter((x) => x.kind === 'occlusion' || x.kind === 'vignette')) {
      const m = MUSCLES[c.muscleKey];
      expect(c.prompt.toLowerCase(), c.id).not.toContain(m.name);
    }
  });
});

describe('muscle card scheduling', () => {
  it('offers new cards first run and hides cards that are not due yet', () => {
    const now = Date.now();
    expect(pickSession(cards, {}, now).length).toBeGreaterThan(0);
    const saved = { [cards[0].id]: gradeCard(undefined, true, now) };
    saved[cards[0].id] = { ...saved[cards[0].id], due: now + 86_400_000 * 5 };
    expect(pickSession(cards, saved, now).map((c) => c.id)).not.toContain(cards[0].id);
  });

  it('keeps muscle cards out of the lesson revisit list', () => {
    const now = Date.now();
    const missed = gradeCard(undefined, false, now);
    expect(dueQuestionIds({ [cards[0].id]: missed }, now + 1e9)).toEqual([]);
  });
});

describe('mnemonic bank', () => {
  it('cites a source for every entry and uses https links', () => {
    for (const m of MNEMONICS) {
      expect(m.sources.length, m.id).toBeGreaterThan(0);
      for (const s of m.sources) expect(s.url.startsWith('https://'), m.id).toBe(true);
    }
  });
  it('has unique ids', () => {
    expect(new Set(MNEMONICS.map((m) => m.id)).size).toBe(MNEMONICS.length);
  });
});

describe('muscle card mixing', () => {
  it('never puts two cards on the same muscle in a row, and mixes muscles and question types', () => {
    const session = pickSession(cards, {}, Date.now());
    expect(session.length).toBe(10);
    for (let i = 1; i < session.length; i++) {
      expect(session[i].muscleKey, `${session[i - 1].id} then ${session[i].id}`).not.toBe(session[i - 1].muscleKey);
    }
    expect(new Set(session.map((c) => c.muscleKey)).size).toBeGreaterThanOrEqual(2);
    expect(new Set(session.map((c) => c.kind)).size).toBeGreaterThanOrEqual(4);
  });

  it('keeps due cards first', () => {
    const now = Date.now();
    const due = cards.find((c) => c.muscleKey === 'vastus-lateralis')!;
    const saved = { [due.id]: { ...gradeCard(undefined, false, now), due: now - 1000 } };
    expect(pickSession(cards, saved, now)[0].id).toBe(due.id);
  });

  it('gives wrong answers from the same body group only', () => {
    const upperArm = ['brachialis', 'coracobrachialis', 'triceps brachii', 'biceps brachii'];
    for (const c of cards.filter((x) => x.muscleKey === 'biceps-brachii' && (x.kind === 'occlusion' || x.kind === 'vignette' || x.kind === 'action'))) {
      for (const opt of c.options) expect(upperArm.map((n) => n.toLowerCase()), c.id).toContain(opt.toLowerCase());
    }
  });
});
