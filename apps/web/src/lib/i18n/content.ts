/*
 * Translated course text (titles, summaries, step headings, goals, control
 * labels) for the current locale and course. Each course has its own files
 * (packages/courses/<site>/src/i18n/<locale>.ts); only the current course's
 * file for the current locale is downloaded: the course layout's load
 * awaits `loadContentStrings()`, and a language change reloads it.
 * Components then call `tr()` for translated copies of subjects, modules,
 * lessons and case categories. Lesson explanations stay in English for now.
 */
import { localizer, type ContentStrings, type Localizer } from '@dfs/content';
import { currentSite } from '#lib/courses.ts';
import { baseLocale, getLocale } from '#lib/i18n/runtime.ts';
import type { SiteId } from '#lib/site.ts';

// One typed module per course and language; each becomes its own chunk,
// fetched only when that course is open in that language.
const files = import.meta.glob<ContentStrings>(
	[
		'../../../../../packages/courses/*/src/i18n/*.ts',
		'!../../../../../packages/courses/*/src/i18n/en.ts'
	],
	{ import: 'default' }
);

const plain = localizer(undefined);
const loaded = new Map<string, Localizer>();

/** Load a course's course text in `locale` (no-op for English, or when already loaded). */
export async function loadContentStrings(site: SiteId | undefined, locale: string = getLocale()) {
	if (!site || locale === baseLocale || loaded.has(`${site}:${locale}`)) return;
	const file = Object.entries(files).find(([path]) =>
		path.endsWith(`/courses/${site}/src/i18n/${locale}.ts`)
	);
	loaded.set(`${site}:${locale}`, file ? localizer(await file[1]()) : plain);
}

/** Translator for the current course and locale; the source text where there is no translation. */
export const tr = (): Localizer => loaded.get(`${currentSite()}:${getLocale()}`) ?? plain;

/** Translator for a given course (pages outside a course, e.g. the home page's daily "Why?"). */
export const trFor = (site: SiteId): Localizer => loaded.get(`${site}:${getLocale()}`) ?? plain;
