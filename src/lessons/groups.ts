import { MODULES } from './index';
import type { Module } from './types';

/** Groups for the tiles on the Lessons page. Names approved by B3x (1 Jan 2027). Modules keep their course order inside a group. */
export const GROUPS: { title: string; modules: number[] }[] = [
  { title: 'The basics', modules: [1, 2, 3, 4, 5] },
  { title: 'Body systems', modules: [6, 7, 8, 9, 10, 37] },
  { title: 'Body areas', modules: [11, 12, 13, 14, 36, 44] },
  { title: 'Movement and healing', modules: [15, 16, 22, 28] },
  { title: 'Injuries and conditions', modules: [17, 24, 25, 26, 29, 31, 32, 33, 34] },
  { title: 'Assessment and treatment', modules: [18, 19, 20, 21, 23, 27, 35] },
  { title: 'Massage practice (not anatomy)', modules: [30, 38, 39, 40, 41, 42, 43] },
];
export const moduleByNumber = (n: number): Module | undefined => MODULES.find((m) => m.number === n);

/** Tile colours run from the header's teal, through its indigo, to a deep indigo. White text is 7:1 or better on every step. */
const STOPS = [[0, 97, 121], [52, 55, 156], [27, 28, 84]];
export function tileColour(i: number, total: number): string {
  const t = total > 1 ? (i / (total - 1)) * 2 : 0;
  const a = Math.min(1, Math.floor(t));
  const f = t - a;
  return `rgb(${STOPS[a].map((v, k) => Math.round(v + (STOPS[a + 1][k] - v) * f)).join(', ')})`;
}
