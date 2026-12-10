// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import BodyMap from '../src/anatomy/BodyMap';
import { MUSCLES, SHAPES, shapeLabel, speechFor } from '../src/anatomy/muscles';
import Settings from '../src/pages/Settings';
import { AuthProvider, type AppUser, type AuthBackend } from '../src/auth';
import { DEFAULTS, readSettings, resetSettingsCache, updateSettings } from '../src/settings';

beforeEach(() => { localStorage.clear(); resetSettingsCache(); });
afterEach(() => { cleanup(); });

describe('settings store', () => {
  it('starts with dyslexia-friendly text and read-aloud off', () => {
    expect(readSettings()).toEqual({ dyslexia: false, readAloud: false, teacherMode: true });
  });

  it('saves on this device and mirrors page-wide settings onto <html>', () => {
    updateSettings({ dyslexia: true, readAloud: true });
    expect(JSON.parse(localStorage.getItem('sm:settings')!)).toMatchObject({ dyslexia: true, readAloud: true });
    expect(document.documentElement.dataset.dyslexia).toBe('true');
    resetSettingsCache();
    expect(readSettings().dyslexia).toBe(true);
  });

  it('ignores broken saved values', () => {
    localStorage.setItem('sm:settings', '{"dyslexia":"yes","readAloud":true');
    expect(readSettings()).toEqual(DEFAULTS);
  });
});

describe('muscle labels', () => {
  it('names every shape with side and view, from the same data the screen shows', () => {
    const left = SHAPES.find((s) => s.id === 'biceps-brachii-left')!;
    expect(shapeLabel(left)).toBe('Left biceps brachii, anterior view');
    expect(shapeLabel(left, { biarticular: true })).toBe('Left biceps brachii, anterior view, biarticular (attention-seeker)');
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
    fireEvent.click(screen.getByRole('button', { name: 'Left rectus femoris, anterior view, biarticular (attention-seeker)' }));
    expect(screen.getByRole('heading', { name: 'Left rectus femoris, anterior view' })).toBeTruthy();
    expect(screen.getByText(MUSCLES['rectus-femoris'].action)).toBeTruthy();
    expect(speak).not.toHaveBeenCalled();
    act(() => updateSettings({ readAloud: true }));
    fireEvent.keyDown(screen.getByRole('button', { name: 'Right vastus lateralis, anterior view' }), { key: 'Enter' });
    expect(speak).toHaveBeenCalledTimes(1);
    expect((speak.mock.calls[0][0] as { text: string }).text).toBe(speechFor(SHAPES.find((s) => s.id === 'vastus-lateralis-right')!));
  });

  it('always marks biarticular muscles in words, not only colour', () => {
    render(<BodyMap />);
    expect(screen.getByRole('button', { name: 'Left biceps brachii, anterior view, biarticular (attention-seeker)' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Left vastus lateralis, anterior view' })).toBeTruthy();
    expect(screen.getByText(/Biarticular, the Drama Llama/)).toBeTruthy();
  });
});

describe('settings page', () => {
  it('switches show their state and only the reading settings are switches', () => {
    render(<AuthProvider><Settings /></AuthProvider>);
    const dys = screen.getByRole('switch', { name: 'Dyslexia-friendly text' });
    expect(dys.getAttribute('aria-checked')).toBe('false');
    fireEvent.click(dys);
    expect(dys.getAttribute('aria-checked')).toBe('true');
    expect(screen.queryByRole('switch', { name: 'Patterns on highlights' })).toBeNull();
    expect(screen.queryByRole('switch', { name: 'Show biarticular muscles' })).toBeNull();
    expect(screen.queryByRole('switch', { name: 'Call them attention-seekers' })).toBeNull();
    // The teacher switch only appears for the teacher role
    expect(screen.queryByRole('switch', { name: 'View in teacher mode' })).toBeNull();
  });

  it('shows the teacher-mode switch only to a teacher', () => {
    const teacher: AppUser = { uid: 't', email: null, name: null, method: 'password', teacher: true };
    const backend = { watch: (cb: (u: AppUser | null) => void) => { cb(teacher); return () => {}; } } as unknown as AuthBackend;
    render(<AuthProvider backend={backend}><Settings /></AuthProvider>);
    const mode = screen.getByRole('switch', { name: 'View in teacher mode' });
    expect(mode.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(mode);
    expect(mode.getAttribute('aria-checked')).toBe('false');
    expect(readSettings().teacherMode).toBe(false);
  });
});
