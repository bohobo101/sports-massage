// @vitest-environment node
// Every source link in lesson content must be live. Six links written from memory once did not exist,
// so this test opens each one. Set SKIP_LINK_CHECK=1 to skip it when offline.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const DIRS = [join(ROOT, 'src', 'lessons'), join(ROOT, 'content', 'lessons')];
const URL_PATTERN = /https?:\/\/[^\s)"'<>`\\\]]+/g;
const TIMEOUT_MS = 20_000;
const CONCURRENCY = 6;
const USER_AGENT = 'Mozilla/5.0 (compatible; LinkCheck/1.0)';

async function collectUrls(): Promise<Map<string, string[]>> {
  const found = new Map<string, string[]>();
  for (const dir of DIRS) {
    for (const name of await readdir(dir)) {
      if (!/\.(ts|md)$/.test(name)) continue;
      const text = await readFile(join(dir, name), 'utf8');
      for (const match of text.matchAll(URL_PATTERN)) {
        const url = match[0].replace(/[.,;:]+$/, '');
        const files = found.get(url) ?? [];
        if (!files.includes(name)) files.push(name);
        found.set(url, files);
      }
    }
  }
  return found;
}

async function isLive(url: string): Promise<{ ok: boolean; status: string }> {
  const attempt = async (method: 'HEAD' | 'GET') => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/pdf;q=0.9,*/*;q=0.8' },
      });
      await res.body?.cancel();
      return { ok: res.status >= 200 && res.status < 300, status: String(res.status) };
    } catch (err) {
      return { ok: false, status: (err as Error).name === 'AbortError' ? 'timeout' : (err as Error).message };
    } finally {
      clearTimeout(timer);
    }
  };
  // Some servers refuse HEAD, so a failed HEAD gets one GET before the link counts as dead.
  const head = await attempt('HEAD');
  if (head.ok) return head;
  return attempt('GET');
}

describe('lesson source links', () => {
  it('every source URL in src/lessons and content/lessons returns a live response', { timeout: 900_000 }, async () => {
    if (process.env.SKIP_LINK_CHECK === '1') return;

    const urls = [...(await collectUrls()).entries()];
    expect(urls.length).toBeGreaterThan(0);

    // Hard failures: the page is gone (404, 410) or the host does not exist.
    // Soft failures: 401, 403, 429, 5xx, timeouts. Many sites block automated clients, so these
    // are listed for a manual check in a real browser rather than failing the build.
    const dead: string[] = [];
    const unconfirmed: string[] = [];
    const queue = [...urls];
    const workers = Array.from({ length: CONCURRENCY }, async () => {
      while (queue.length) {
        const [url, files] = queue.shift()!;
        const result = await isLive(url);
        if (result.ok) continue;
        const line = `${result.status}  ${url}  (in ${files.join(', ')})`;
        if (result.status === '404' || result.status === '410' || /ENOTFOUND|EAI_AGAIN/.test(result.status)) {
          dead.push(line);
        } else {
          unconfirmed.push(line);
        }
      }
    });
    await Promise.all(workers);

    if (unconfirmed.length) console.warn(`Source links to confirm by hand in a browser:\n${unconfirmed.join('\n')}`);
    expect(dead, `Dead source links (404, 410 or no such host):\n${dead.join('\n')}`).toEqual([]);
  });
});
