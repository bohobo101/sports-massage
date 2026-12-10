// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '../src/App';
import { navigate } from '../src/router';
import { gradeCard, isDue, migrateLegacyCard } from '../src/lessons/srs';
import { State } from 'ts-fsrs';
import { dueQuestionIds } from '../src/lessons/review';
import { LESSONS, lessonById, passed } from '../src/lessons';
import { readLearning, resetLearningCache } from '../src/lessons/store';
import { nextLessonAfter } from '../src/pages/Lesson';

window.scrollTo = () => {};
const DAY = 86_400_000;

beforeEach(() => { localStorage.clear(); resetLearningCache(); });
afterEach(() => { cleanup(); localStorage.clear(); resetLearningCache(); history.replaceState(null, '', '/'); });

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
    expect(LESSONS.filter((l) => l.module === 17).map((l) => l.code)).toEqual(['17.1', '17.2', '17.3', '17.4']);
    expect(LESSONS.filter((l) => l.module === 18).map((l) => l.code)).toEqual(['18.1', '18.2', '18.3']);
    expect(LESSONS.filter((l) => l.module === 19).map((l) => l.code)).toEqual(['19.1', '19.2', '19.3']);
    expect(LESSONS.filter((l) => l.module === 20).map((l) => l.code)).toEqual(['20.1', '20.2', '20.3']);
    expect(LESSONS.filter((l) => l.module === 21).map((l) => l.code)).toEqual(['21.1', '21.2', '21.3']);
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
  it('uses an 80 per cent pass mark', () => {
    expect(passed(4, 5)).toBe(true);
    expect(passed(3, 5)).toBe(false);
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
    expect(screen.getByRole('link', { name: /1\.1 The anatomical position/ }).getAttribute('href')).toBe('/lessons/m1-l1-anatomical-position');
  });

  it('shows the simpler explanation beside the original after "I don’t understand"', () => {
    render(<App />);
    act(() => navigate(`/lessons/${LESSONS[0].id}`));
    const section = lessonById(LESSONS[0].id)!.sections[0];
    expect(screen.queryByText(section.simpler)).toBeNull();
    fireEvent.click(screen.getAllByRole('button', { name: 'I don’t understand' })[0]);
    expect(screen.getByText(section.simpler)).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'A simpler explanation' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Original' })).toBeTruthy();
  });

  it('asks for a reason only after a down vote, and saves it', () => {
    render(<App />);
    act(() => navigate(`/lessons/${LESSONS[0].id}`));
    const sectionId = lessonById(LESSONS[0].id)!.sections[0].id;
    fireEvent.click(screen.getAllByRole('button', { name: /Not helpful/ })[0]);
    expect(readLearning().explanations[sectionId].vote).toBe('down');
    fireEvent.change(screen.getByLabelText('Tell us why it did not help (optional)'), { target: { value: 'Too long' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save note' }));
    expect(readLearning().explanations[sectionId].why).toBe('Too long');
  });

  it('passes at 4 out of 5 (80 per cent) and keeps the wrong answer for review', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    // Get one question wrong out of five: 80 per cent, which is a pass.
    lesson.questions.forEach((q, i) => {
      const pick = i === 0 ? (q.answer === 0 ? 1 : 0) : q.answer;
      fireEvent.click(container.querySelector(`input[name="${q.id}"][value="${pick}"]`)!);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(screen.getAllByText(/You got 4 out of 5 right/).length).toBeGreaterThan(0);
    expect(readLearning().quizzes[lesson.id].passed).toBe(true);
    expect(readLearning().cards[lesson.questions[0].id].state).toBe(State.Learning);
  });

  it('shows one retest button, a Next part link and a score bar after a check', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    lesson.questions.forEach((q, i) => {
      const pick = i === 0 ? (q.answer === 0 ? 1 : 0) : q.answer;
      fireEvent.click(container.querySelector(`input[name="${q.id}"][value="${pick}"]`)!);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(screen.queryByRole('button', { name: 'Test me again' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Try the check again' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Take the test again' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Next part' }).getAttribute('href')).toBe(`/lessons/${LESSONS[2].id}`);
    const bar = document.querySelector('.score-bar') as HTMLElement;
    expect(bar.getAttribute('role')).toBe('status');
    expect(bar.textContent).toContain('You got 4 out of 5 right');
  });

  it('congratulates a full score in the score bar', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    lesson.questions.forEach((q) => {
      fireEvent.click(container.querySelector(`input[name="${q.id}"][value="${q.answer}"]`)!);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect((document.querySelector('.score-bar') as HTMLElement).textContent).toContain('Congratulations! You got 5 out of 5 right.');
  });

  it('reassures the learner that they can retake the test', () => {
    const { container } = render(<App />);
    const lesson = lessonById(LESSONS[1].id)!;
    act(() => navigate(`/lessons/${lesson.id}`));
    lesson.questions.forEach((q) => {
      fireEvent.click(container.querySelector(`input[name="${q.id}"][value="${q.answer}"]`)!);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Check my answers' }));
    expect(screen.getByText(/You can take the test as many times as you need to/)).toBeTruthy();
  });

  it('has no next part after the last lesson', () => {
    expect(nextLessonAfter(LESSONS[LESSONS.length - 1])).toBeUndefined();
    expect(nextLessonAfter(LESSONS[0])?.id).toBe(LESSONS[1].id);
  });
});
