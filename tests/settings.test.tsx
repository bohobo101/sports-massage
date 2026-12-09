// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import BodyMap from '../src/anatomy/BodyMap';
import { MUSCLES, SHAPES, shapeLabel, speechFor } from '../src/anatomy/muscles';
import Settings from '../src/pages/Settings';
import { DEFAULTS, readSettings, resetSettingsCache, updateSettings } from '../src/settings';

beforeEach(() => { localStorage.clear(); resetSettingsCache(); });
afterEach(() => { cleanup(); });

describe('settings store', () => {
  it('starts with patterns on and everything else off', () => {
    expect(readSettings()).toEqual({ dyslexia: false, patterns: true, readAloud: false, biarticular: false, dramaQueens: false });
  });

  it('saves on this device and mirrors page-wide settings onto <html>', () => {
    updateSettings({ dyslexia: true, patterns: false });
    expect(JSON.parse(localStorage.getItem('sm:settings')!)).toMatchObject({ dyslexia: true, patterns: false });
    expect(document.documentElement.dataset.dyslexia).toBe('true');
    expect(document.documentElement.dataset.patterns).toBe('false');
    resetSettingsCache();
    expect(readSettings().dyslexia).toBe(true);
  });

  it('ignores broken saved values', () => {
    localStorage.setItem('sm:settings', '{"dyslexia":"yes","patterns":false');
    expect(readSettings()).toEqual(DEFAULTS);
  });
});

describe('muscle labels', () => {
  it('names every shape with side and view, from the same data the screen shows', () => {
    const left = SHAPES.find((s) => s.id === 'biceps-brachii-left')!;
    expect(shapeLabel(left)).toBe('Left biceps brachii, anterior view');
    expect(shapeLabel(left, { biarticular: true, dramaQueens: true })).toBe('Left biceps brachii, anterior view, biarticular (attention-seeker)');
    const words = speechFor(left);
    for (const part of [MUSCLES['biceps-brachii'].origin, MUSCLES['biceps-brachii'].insertion, MUSCLES['biceps-brachii'].action]) expect(words).toContain(part);
    expect(new Set(SHAPES.map((s) => shapeLabel(s))).size).toBe(SHAPES.length);
  });
});

describe('body map', () => {
  it('shows facts on tap and reads them aloud only when the setting is on', () => {
    const speak = vi.fn();
    Object.assign(window, { speechSynthesis: { speak, cancel: vi.fn() }, SpeechSynthesisUtterance: class { constructor(public text: string) {} } });
    render(<BodyMap />);
    fireEvent.click(screen.getByRole('button', { name: 'Left rectus femoris, anterior view' }));
    expect(screen.getByRole('heading', { name: 'Left rectus femoris, anterior view' })).toBeTruthy();
    expect(screen.getByText(MUSCLES['rectus-femoris'].action)).toBeTruthy();
    expect(speak).not.toHaveBeenCalled();
    act(() => updateSettings({ readAloud: true }));
    fireEvent.keyDown(screen.getByRole('button', { name: 'Right vastus lateralis, anterior view' }), { key: 'Enter' });
    expect(speak).toHaveBeenCalledTimes(1);
    expect((speak.mock.calls[0][0] as { text: string }).text).toBe(speechFor(SHAPES.find((s) => s.id === 'vastus-lateralis-right')!));
  });

  it('marks biarticular muscles in words, not only colour', () => {
    updateSettings({ biarticular: true });
    render(<BodyMap />);
    expect(screen.getByRole('button', { name: 'Left biceps brachii, anterior view, biarticular' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Left vastus lateralis, anterior view' })).toBeTruthy();
    expect(screen.getByText(/Biarticular, crosses two joints/)).toBeTruthy();
  });
});

describe('settings page', () => {
  it('switches show their state and only offer the nickname when biarticular is on', () => {
    render(<Settings />);
    const dys = screen.getByRole('switch', { name: 'Dyslexia-friendly text' });
    expect(dys.getAttribute('aria-checked')).toBe('false');
    fireEvent.click(dys);
    expect(dys.getAttribute('aria-checked')).toBe('true');
    expect(screen.getByRole('switch', { name: 'Patterns on highlights' }).getAttribute('aria-checked')).toBe('true');
    expect(screen.queryByRole('switch', { name: 'Call them attention-seekers' })).toBeNull();
    fireEvent.click(screen.getByRole('switch', { name: 'Show biarticular muscles' }));
    expect(screen.getByRole('switch', { name: 'Call them attention-seekers' })).toBeTruthy();
  });
});
