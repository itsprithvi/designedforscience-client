/*
 * The daily "Why?": one everyday mystery a day, open to everyone (no
 * sign-in), meant to be shared. Each is a case study or a big idea; the days
 * go round every course's case studies and big ideas, taking the subjects in turn (math, physics,
 * chemistry, botany, zoology, math, …), then start again.
 *
 * The day changes at midnight India time, the same for everyone.
 */
import type { CaseMeta } from '@dfs/content';
import { courses } from '#lib/courses.ts';
import { SITES, type SiteId } from '#lib/site.ts';

export type Why = { site: SiteId; meta: CaseMeta; day: number };

/** Day 0 of the daily "Why?" (launch). */
const START = Date.UTC(2026, 11, 10);
const DAY = 86_400_000;
const IST = 5.5 * 3_600_000;

/** Every case study, subjects taking turns. */
const order: { site: SiteId; meta: CaseMeta }[] = (() => {
	const lists = SITES.map((site) =>
		[...courses[site].allCases(), ...courses[site].allIdeas()].map((meta) => ({ site, meta }))
	);
	const out: { site: SiteId; meta: CaseMeta }[] = [];
	for (let i = 0; out.length < lists.reduce((n, l) => n + l.length, 0); i++)
		for (const l of lists) if (l[i]) out.push(l[i]);
	return out;
})();

/** Today's day number (India time), counted from START. */
export const today = (now = Date.now()) => Math.floor((now + IST - START) / DAY);

/** The "Why?" of a given day. */
export function whyOn(day: number): Why {
	const i = ((day % order.length) + order.length) % order.length;
	return { ...order[i], day };
}

/** The days before `day`, newest first. */
export const earlier = (day: number, count: number) =>
	Array.from({ length: count }, (_, k) => whyOn(day - 1 - k));
