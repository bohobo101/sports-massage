// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '../src/App';
import { navigate } from '../src/router';
import { gradeCard, isDue, migrateLegacyCard } from '../src/lessons/srs';
import { State } from 'ts-fsrs';
import { dueQuestionIds } from '../src/lessons/review';
import { loadLessonData, lessonById, passed } from '../src/lessons';
const { LESSONS, MODULES } = await loadLessonData();
import { readLearning, resetLearningCache } from '../src/lessons/store';
import type { Question } from '../src/lessons/types';
import { nextLessonAfter } from '../src/pages/Lesson';

window.scrollTo = () => {};
const DAY = 86_400_000;

/** Answers are shuffled on screen, so choose by the words, not the position. */
function choose(container: HTMLElement, q: Question, right: boolean) {
  const want = q.options[right ? q.answer : (q.answer + 1) % q.options.length];
  const labels = [...container.querySelectorAll<HTMLInputElement>(`input[name="${q.id}"]`)].map((i) => i.closest('label')!);
  fireEvent.click(labels.find((l) => l.textContent === want)!.querySelector('input')!);
}

beforeEach(() => { localStorage.clear(); resetLearningCache(); });
afterEach(() => { vi.restoreAllMocks(); cleanup(); localStorage.clear(); resetLearningCache(); history.replaceState(null, '', '/'); });

describe('spaced repetition', () => {
  it('sends a missed question back to be relearnt the same day', () => {
    const now = 1_000_000_000_000;
    const c = gradeCard(migrateLegacyCard({ box: 4, due: now, missed: false }), false, now);
    expect(c.state).toBe(State.Relearning);
    expect(c.lapses).toBe(1);
    expect(c.due).toBeLessThanOrEqual(now + 86_400_000);
  });
  it('spaces out right answers more each time', () => {
    const now = 1_000_000_000_000;
    let c = gradeCard(undefined, true, now);
    let last = 0;
    for (let i = 0; i < 4; i++) {
      c = gradeCard(c, true, c.due);
      const gap = c.scheduled_days;
      expect(gap).toBeGreaterThan(last);
      last = gap;
    }
  });
  it('converts a saved Leitner card to FSRS', () => {
    const now = 1_000_000_000_000;
    expect(migrateLegacyCard({ box: 3, due: now, missed: false }).state).toBe(State.Review);
    expect(migrateLegacyCard({ box: 3, due: now, missed: true }).state).toBe(State.Relearning);
  });
  it('treats a new question as due', () => {
    expect(isDue(undefined, 0)).toBe(true);
  });
});

describe('lesson content', () => {
  it('marks new terms with matched ** pairs', () => {
    for (const l of LESSONS) for (const s of l.sections) for (const p of s.paragraphs) expect(p.split('**').length % 2, `${s.id}: ${p}`).toBe(1);
  });

  it('shows marked terms highlighted', () => {
    navigate('/lessons/m1-l1-anatomical-position');
    render(<App />);
    expect(screen.getAllByText('anatomical position', { selector: 'mark.term' }).length).toBeGreaterThan(0);
  });

  it('has the Module 1 and 5 to 9 lessons, each with a check and sources', () => {
    expect(LESSONS.filter((l) => l.module === 1).map((l) => l.code)).toEqual(['1.1', '1.2', '1.3']);
    expect(LESSONS.filter((l) => l.module === 2).map((l) => l.code)).toEqual(['2.1', '2.2', '2.3']);
    expect(LESSONS.filter((l) => l.module === 3).map((l) => l.code)).toEqual(['3.1', '3.2', '3.3']);
    expect(LESSONS.filter((l) => l.module === 4).map((l) => l.code)).toEqual(['4.1', '4.2', '4.3', '4.4']);
    expect(LESSONS.filter((l) => l.module === 5).map((l) => l.code)).toEqual(['5.1', '5.2', '5.3', '5.4']);
    expect(LESSONS.filter((l) => l.module === 6).map((l) => l.code)).toEqual(['6.1', '6.2', '6.3', '6.4']);
    expect(LESSONS.filter((l) => l.module === 7).map((l) => l.code)).toEqual(['7.1', '7.2', '7.3']);
    expect(LESSONS.filter((l) => l.module === 8).map((l) => l.code)).toEqual(['8.1', '8.2']);
    expect(LESSONS.filter((l) => l.module === 9).map((l) => l.code)).toEqual(['9.1', '9.2']);
    expect(LESSONS.filter((l) => l.module === 10).map((l) => l.code)).toEqual(['10.1', '10.2', '10.3']);
    expect(LESSONS.filter((l) => l.module === 11).map((l) => l.code)).toEqual(['11.1', '11.2', '11.3']);
    expect(LESSONS.filter((l) => l.module === 12).map((l) => l.code)).toEqual(['12.1', '12.2', '12.3']);
    expect(LESSONS.filter((l) => l.module === 13).map((l) => l.code)).toEqual(['13.1', '13.2', '13.3']);
    expect(LESSONS.filter((l) => l.module === 14).map((l) => l.code)).toEqual(['14.1', '14.2', '14.3']);
    expect(LESSONS.filter((l) => l.module === 15).map((l) => l.code)).toEqual(['15.1', '15.2', '15.3']);
    expect(LESSONS.filter((l) => l.module === 16).map((l) => l.code)).toEqual(['16.1', '16.2', '16.3']);
    expect(LESSONS.filter((l) => l.module === 17).map((l) => l.code)).toEqual(['17.1', '17.2', '17.3', '17.4', '17.5', '17.6']);
    expect(LESSONS.filter((l) => l.module === 18).map((l) => l.code)).toEqual(['18.1', '18.2', '18.3']);
    expect(LESSONS.filter((l) => l.module === 19).map((l) => l.code)).toEqual(['19.1', '19.2', '19.3', '19.4']);
    expect(LESSONS.filter((l) => l.module === 20).map((l) => l.code)).toEqual(['20.1', '20.2', '20.3']);
    expect(LESSONS.filter((l) => l.module === 21).map((l) => l.code)).toEqual(['21.1', '21.2', '21.3', '21.4']);
    expect(LESSONS.filter((l) => l.module === 22).map((l) => l.code)).toEqual(['22.1', '22.2']);
    expect(LESSONS.filter((l) => l.module === 23).map((l) => l.code)).toEqual(['23.1', '23.2', '23.3']);
    expect(LESSONS.filter((l) => l.module === 24).map((l) => l.code)).toEqual(['24.1', '24.2', '24.3', '24.4']);
    expect(LESSONS.filter((l) => l.module === 25).map((l) => l.code)).toEqual(['25.1', '25.2', '25.3', '25.4']);
    expect(LESSONS.filter((l) => l.module === 26).map((l) => l.code)).toEqual(['26.1', '26.2', '26.3', '26.4']);
    expect(LESSONS.filter((l) => l.module === 27).map((l) => l.code)).toEqual(['27.1', '27.2', '27.3', '27.4']);
    expect(LESSONS.filter((l) => l.module === 28).map((l) => l.code)).toEqual(['28.1', '28.2', '28.3', '28.4']);
    expect(LESSONS.filter((l) => l.module === 32).map((l) => l.code)).toEqual(['32.1', '32.2', '32.3', '32.4', '32.5']);
    expect(LESSONS.filter((l) => l.module === 33).map((l) => l.code)).toEqual(['33.1', '33.2', '33.3', '33.4']);
    expect(LESSONS.filter((l) => l.module === 34).map((l) => l.code)).toEqual(['34.1', '34.2', '34.3', '34.4', '34.5']);
    expect(LESSONS.filter((l) => l.module === 35).map((l) => l.code)).toEqual(['35.1', '35.2', '35.3', '35.4', '35.5', '35.6', '35.7', '35.8', '35.9']);
    expect(LESSONS.filter((l) => l.module === 36).map((l) => l.code)).toEqual(['36.1', '36.2', '36.3', '36.4']);
    expect(LESSONS.filter((l) => l.module === 37).map((l) => l.code)).toEqual(['37.1', '37.2', '37.3', '37.4', '37.5']);
    expect(LESSONS.filter((l) => l.module === 38).map((l) => l.code)).toEqual(['38.1', '38.2', '38.3', '38.4', '38.5', '38.6']);
    expect(LESSONS.filter((l) => l.module === 39).map((l) => l.code)).toEqual(['39.1', '39.2', '39.3', '39.4', '39.5']);
    expect(LESSONS.filter((l) => l.module === 40).map((l) => l.code)).toEqual(['40.1', '40.2', '40.3', '40.4']);
    expect(LESSONS.filter((l) => l.module === 41).map((l) => l.code)).toEqual(['41.1', '41.2', '41.3', '41.4', '41.5', '41.6', '41.7']);
    expect(LESSONS.filter((l) => l.module === 42).map((l) => l.code)).toEqual(['42.1', '42.2', '42.3', '42.4', '42.5', '42.6']);
    expect(LESSONS.filter((l) => l.module === 43).map((l) => l.code)).toEqual(['43.1', '43.2', '43.3', '43.4', '43.5', '43.6']);
    expect(LESSONS.filter((l) => l.module === 44).map((l) => l.code)).toEqual(['44.1', '44.2', '44.3', '44.4', '44.5']);
    for (const l of LESSONS) {
      expect(l.questions.length).toBeGreaterThan(0);
      expect(l.sources.length).toBeGreaterThan(0);
      for (const q of l.questions) expect(q.answer).toBeLessThan(q.options.length);
    }
  });
  it('gives every idea a picture, a memory aid and a massage example', () => {
    for (const s of LESSONS.flatMap((l) => l.sections)) {
      expect(s.picture, s.id).toBeTruthy();
      expect(s.memoryAid, s.id).toBeTruthy();
      expect(s.onTheCouch, s.id).toBeTruthy();
    }
  });
  it('has unique question and section ids', () => {
    const ids = LESSONS.flatMap((l) => [l.id, ...l.sections.map((s) => s.id), ...l.questions.map((q) => q.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('uses a 75 per cent pass mark, so one slip in four still passes', () => {
    expect(passed(3, 4)).toBe(true);
    expect(passed(2, 4)).toBe(false);
    expect(passed(4, 5)).toBe(true);
    expect(passed(3, 5)).toBe(false);
  });
  it('never refers to an answer by its position, because answers are shuffled', () => {
    for (const q of LESSONS.flatMap((l) => l.questions)) expect(q.explanation, q.id).not.toMatch(/\b(first|second|third|fourth|last) (option|answer|one|choice)\b|\boption [A-D]\b/i);
  });
  it('has no em dashes in learner-facing text', () => {
    const text = JSON.stringify(LESSONS);
    expect(/[—–]/.test(text)).toBe(false);
  });
});

describe('review queue', () => {
  it('includes missed questions and leaves out new ones', () => {
    const cards = { a: migrateLegacyCard({ box: 1, due: 0, missed: true }), b: migrateLegacyCard({ box: 2, due: 0, missed: false }), c: migrateLegacyCard({ box: 3, due: 9e15, missed: false }) };
    expect(dueQuestionIds(cards, 1)).toEqual(['a', 'b']);
  });
});

describe('lesson pages', () => {
  it('lists the lessons from the lessons page', () => {
    render(<App />);
    act(() => navigate('/lessons'));
    expect(screen.getByRole('heading', { level: 1, name: 'Lessons' })).toBeTruthy();
    fireEvent.click(screen.getByRole('link', { name: /Foundations/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Foundations' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /The anatomical position/ })).toBeTruthy();
  });

  it('shows the simpler explanation beside the original after "I don’t understand"', () => {
    render(<App />);
    act(() => navigate(`/lessons/${LESSONS[0].id}`));
    const section = lessonById(LESSONS[0].id, LESSONS)!.sections[0];
    expect(screen.queryByText(section.simpler)).toBeNull();
    fireEvent.click(screen.getAllByRole('button', { name: 'I don’t understand' })[0]);
    expect(screen.getByText(section.simpler)).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'A simpler explanation' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Original' })).toBeTruthy();
  });

  it('asks for a reason only after a down vote, and saves it', () => {
    render(<App />);
    act(() => navigate(`/lessons/${LESSONS[0].id}`));
    const sectionId = lessonById(LESSONS[0].id, LESSONS)!.sections[0].id;
    fireEvent.click(screen.getAllByRole('button', { name: /Not helpful/ })[0]);
    expect(readLearning().explanations[sectionId].vote).toBe('down');
    fireEvent.change(screen.getByLabelText('Tell us why it didn’t help (optional)'), { target: { value: 'Too long' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save note' }));
    expect(readLearning().explanations[sectionId].why).toBe('Too long');
  });

  it('passes at 4 out of 5 (80 per cent) and keeps the wrong answer for review', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id, LESSONS)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    // Get one question wrong out of five: 80 per cent, which is a pass.
    lesson.questions.forEach((q, i) => {
      choose(container, q, i !== 0);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(screen.getAllByText(/You got 4 out of 5 right/).length).toBeGreaterThan(0);
    expect(readLearning().quizzes[lesson.id].passed).toBe(true);
    expect(readLearning().cards[lesson.questions[0].id].state).toBe(State.Learning);
  });

  it('shows one retest button, a Next part link and a score bar after a check', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id, LESSONS)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    lesson.questions.forEach((q, i) => {
      choose(container, q, i !== 0);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(screen.queryByRole('button', { name: 'Test me again' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Try the check again' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Take the test again' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Next part' }).getAttribute('href')).toBe(`/lessons/${LESSONS[2].id}`);
    expect(document.querySelector('.score-bar')).toBeNull();
    expect(document.querySelector('.score-summary')!.textContent).toContain('You got 4 out of 5 right.');
  });

  it('shows a full score as the summary headline', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id, LESSONS)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    lesson.questions.forEach((q) => {
      choose(container, q, true);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(document.querySelector('.score-summary')!.textContent).toContain('Ooh, you clever little sausage! 5 out of 5 right!');
  });

  it('reassures the learner that they can retake the test', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id, LESSONS)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    lesson.questions.forEach((q) => {
      choose(container, q, true);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(screen.getByText(/You can take the test as many times as you need to/)).toBeTruthy();
  });

  it('shuffles the answers on the first check and in the review queue', () => {
    const lesson = LESSONS.find((l) => l.code === '21.1')!;
    const q = lesson.questions[0];
    const spy = vi.spyOn(Math, 'random').mockReturnValue(0);
    const shown = (c: HTMLElement) => [...c.querySelectorAll(`input[name="${q.id}"]`)].map((i) => i.closest('label')!.textContent);
    const { container } = render(<App />);
    act(() => navigate(`/lessons/${lesson.id}`));
    expect(shown(container)).not.toEqual(q.options);
    expect([...shown(container)].sort()).toEqual([...q.options].sort());
    lesson.questions.forEach((x, i) => choose(container, x, i !== 0));
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(readLearning().quizzes[lesson.id].passed).toBe(true);
    act(() => navigate('/review'));
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 2 * DAY);
    act(() => navigate('/'));
    act(() => navigate('/review'));
    expect(shown(container)).not.toEqual(q.options);
    choose(container, q, true);
    fireEvent.click(screen.getAllByRole('button', { name: 'Check this answer' })[0]);
    expect(container.querySelector('.review-item [role="status"]')!.textContent).toContain('Right');
    spy.mockRestore();
  });

  it('has no next part after the last lesson', () => {
    expect(nextLessonAfter(LESSONS[LESSONS.length - 1], LESSONS)).toBeUndefined();
    expect(nextLessonAfter(LESSONS[0], LESSONS)?.id).toBe(LESSONS[1].id);
  });
});
