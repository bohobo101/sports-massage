// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '../src/App';
import { explainError } from '../src/errors';
import { navigate, normalise } from '../src/router';
import { resetSettingsCache } from '../src/settings';
import { recordQuiz, resetLearningCache } from '../src/lessons/store';

window.scrollTo = () => {}; // jsdom has no scrolling

afterEach(() => { cleanup(); localStorage.clear(); resetSettingsCache(); resetLearningCache(); history.replaceState(null, '', '/'); });

describe('router', () => {
  it('treats a trailing slash as the same page', () => {
    expect(normalise('/privacy/')).toBe('/privacy');
    expect(normalise('/')).toBe('/');
  });
});

describe('app errors', () => {
  it('explains app codes and falls back to the kit list', () => {
    expect(explainError({ code: 'app/not-configured' })).toBe('Sign-in isn’t set up yet. Please try again later (app/not-configured)');
    expect(explainError({ code: 'auth/invalid-credential' })).toMatch(/sort it \(auth\/invalid-credential\)$/);
  });
});

describe('app shell', () => {
  it('shows the home page and the footer, with no cookie bar (analytics is cookieless)', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { level: 1, name: /Sports Massage Anatomy/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Yep, fine with me' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Change cookie settings' })).toBeNull();
    expect((await screen.findAllByRole('link', { name: /Leave a £3 tip/ })).map((a) => a.getAttribute('href'))).toContain('/tip/footer');
  });

  it('home follows progress once a lesson is tried, and Practise is in the menu', async () => {
    recordQuiz('m1-l1-anatomical-position', { score: 4, total: 4, passed: true, at: 0 }, []);
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Continue where you left off' })).toBeTruthy();
    expect((await screen.findByRole('link', { name: /^Continue: 1\.2 / })).getAttribute('href')).toBe('/lessons/m1-l2-directional-terms');
    expect(await screen.findByText(/Lessons passed: 1 of \d+/)).toBeTruthy();
    await act(async () => navigate('/practise'));
    expect(document.title).toBe('Practise: Sports Massage Anatomy');
    expect(screen.getByRole('link', { name: 'Muscle cards' })).toBeTruthy();
  });

  it('gives every page its own title and moves focus to the h1', async () => {
    render(<App />);
    await act(async () => navigate('/privacy'));
    expect(document.title).toBe('Privacy notice: Sports Massage Anatomy');
    expect(document.activeElement?.textContent).toBe('Privacy notice');
    await act(async () => navigate('/nowhere'));
    expect(await screen.findByRole('heading', { level: 1, name: /^404\. This is not the page/ })).toBeTruthy();
  });


  it('asks guests to sign in before sending feedback', async () => {
    history.replaceState(null, '', '/feedback');
    render(<App />);
    expect(await screen.findByText(/Please sign in to send a message/)).toBeTruthy();
  });

  it('checks the sign-in form before sending anything', async () => {
    history.replaceState(null, '', '/account');
    render(<App />);
    fireEvent.click(await screen.findByRole('button', { name: 'Sign in' }));
    expect((await screen.findAllByText('Enter your email address')).length).toBeGreaterThan(0);
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'a@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'I’m new here, create an account' }));
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'short' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect((await screen.findAllByText('Password must be at least 10 characters')).length).toBeGreaterThan(0);
  });
});
