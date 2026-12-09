// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '../src/App';
import { explainError } from '../src/errors';
import { navigate, normalise } from '../src/router';
import { resetSettingsCache } from '../src/settings';

window.scrollTo = () => {}; // jsdom has no scrolling

afterEach(() => { cleanup(); localStorage.clear(); resetSettingsCache(); history.replaceState(null, '', '/'); });

describe('router', () => {
  it('treats a trailing slash as the same page', () => {
    expect(normalise('/privacy/')).toBe('/privacy');
    expect(normalise('/')).toBe('/');
  });
});

describe('app errors', () => {
  it('explains app codes and falls back to the kit list', () => {
    expect(explainError({ code: 'app/not-configured' })).toBe('Sign-in is not set up yet. Please try again later (app/not-configured)');
    expect(explainError({ code: 'auth/invalid-credential' })).toMatch(/incorrect \(auth\/invalid-credential\)$/);
  });
});

describe('app shell', () => {
  it('shows the home page, the cookie bar and the footer', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'A dancer in a blue floral pattern' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Yep, fine with me' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'No thanks' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Buy me a cuppa/ }).getAttribute('href')).toBe('https://ko-fi.com/afterdarkdesigns?ref=footer');
  });

  it('gives every page its own title and moves focus to the h1', async () => {
    render(<App />);
    await act(async () => navigate('/privacy'));
    expect(document.title).toBe('Privacy notice | Sports Massage Anatomy');
    expect(document.activeElement?.textContent).toBe('Privacy notice');
    await act(async () => navigate('/nowhere'));
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy();
  });

  it('hides the cookie bar after a choice and announces it', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'No thanks' }));
    expect(screen.queryByRole('button', { name: 'No thanks' })).toBeNull();
    expect(screen.getByText(/rejected analytics cookies/)).toBeTruthy();
    expect(localStorage.getItem('kit:analytics-consent')).toBe('denied');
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
