'use client';
import { useEffect } from 'react';
import { kofiUrl, REDIRECT_DELAY_MS, WORDING, type TipSpot } from '../lib/kofi';

/**
 * The page behind `/tip/<spot>` (PLAYBOOK section 5.10). Forwards to Ko-fi after a short pause so
 * Cloudflare Web Analytics counts the visit. If the forward fails, the link still works.
 * Render it before the router, or as the route for `/tip/:spot`. Never put it in the nav.
 */
export default function TipRedirect({ spot }: { spot: TipSpot }) {
  const href = kofiUrl(spot);
  useEffect(() => {
    document.title = 'Ko-fi';
    const id = window.setTimeout(() => window.location.replace(href), REDIRECT_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [href]);
  return (
    <main className="kofi-redirect" id="main">
      <h1 tabIndex={-1}>{WORDING.redirecting}</h1>
      <p><a className="kofi-link kofi-filled" href={href}>{WORDING.redirectFallback}</a></p>
    </main>
  );
}
