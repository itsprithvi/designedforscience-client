/*
 * Every internal URL is built here, so a route change touches one file.
 * Courses live under their site: /math, /physics, /chemistry. One page per
 * lesson: the step is a query (?step=3), and step 1 has none. Every
 * language shares the same URLs (the browser swaps the words).
 */
import { resolve } from '$app/paths';
import { IDEAS } from '@dfs/content';

const to = (path: string) => resolve(path);
/** The query goes inside resolve() too, so every link is a resolved one. */
const withStep = (path: string, step: number) => to(step > 1 ? `${path}?step=${step}` : path);

export const routes = {
	/** Designed for Science's home page. */
	home: () => to('/'),
	/** A course's home: its map of layers, modules and lessons. */
	course: (site: string) => to(`/${site}`),
	/** A lesson. Each course has one subject, whose id is the site's ("math"…). */
	lesson: (site: string, module: string, lesson: string, step = 1) =>
		withStep(`/${site}/learn/${module}/${lesson}`, step),
	/** The small quiz at the end of a lesson. */
	quiz: (site: string, module: string, lesson: string) =>
		to(`/${site}/learn/${module}/${lesson}/quiz`),
	/** The big quiz at the end of a module. */
	moduleQuiz: (site: string, module: string) => to(`/${site}/learn/${module}/quiz`),
	cases: (site: string) => to(`/${site}/cases`),
	caseStudy: (site: string, id: string, step = 1) => withStep(`/${site}/cases/${id}`, step),
	/** "Big ideas, simplified": the list, and one big idea. */
	ideas: (site: string) => to(`/${site}/ideas`),
	idea: (site: string, id: string, step = 1) => withStep(`/${site}/ideas/${id}`, step),
	/** A case study or a big idea (a case study in the "ideas" category), whichever `c` is. */
	story: (site: string, c: { category: string; lesson: { id: string } }, step = 1) =>
		c.category === IDEAS
			? withStep(`/${site}/ideas/${c.lesson.id}`, step)
			: withStep(`/${site}/cases/${c.lesson.id}`, step),
	/** Voluntary support (everything is free). */
	support: () => to('/support'),
	/** Appearance, lessons, language and account settings. */
	settings: () => to('/settings'),
	privacy: () => to('/privacy'),
	terms: () => to('/terms'),
	refunds: () => to('/refunds'),
	contact: () => to('/contact'),
	/** The contact form, about a page (it fills in which page the report is about). */
	report: (from: string) => to(`/contact?from=${encodeURIComponent(from)}`)
};
