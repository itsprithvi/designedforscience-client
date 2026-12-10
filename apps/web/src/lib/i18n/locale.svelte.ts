/*
 * The learner's language. Pages are pre-built once, in English; after the
 * app starts it switches to the saved language, and the picker switches it
 * at any time, without reloading. `lang.current` is what the page renders
 * in: the root layout re-renders everything when it changes.
 *
 * app.html has a tiny script that hides the page before first paint when a
 * non-English language is saved, so learners don't see English flash by;
 * `reveal()` shows it again once the right words are in place.
 */
import { tick } from 'svelte';
import {
	baseLocale,
	getTextDirection,
	isLocale,
	setLocale,
	type Locale
} from '#lib/i18n/runtime.ts';
import { currentSite } from '#lib/courses.ts';
import { loadContentStrings } from './content.ts';
import { loadMessages } from './messages.ts';

/** Also read by the script in app.html; keep the two in step. */
const KEY = 'dfm:locale';

export const lang = $state<{ current: Locale }>({ current: baseLocale });

function saved(): Locale {
	try {
		const value = localStorage.getItem(KEY);
		if (value && isLocale(value)) return value;
	} catch {
		// Storage blocked (private mode): use English.
	}
	return baseLocale;
}

/** Switch every word on the page to `locale` (and remember it). */
export async function useLocale(locale: Locale, remember = true) {
	await Promise.all([loadMessages(locale), loadContentStrings(currentSite(), locale)]);
	if (remember)
		try {
			localStorage.setItem(KEY, locale);
		} catch {
			// Not remembered; still switches for this visit.
		}
	setLocale(locale);
	document.documentElement.lang = locale;
	document.documentElement.dir = getTextDirection(locale);
	lang.current = locale;
	await tick();
}

/** On start-up: switch to the saved language, then show the page. */
export async function startLocale() {
	const locale = saved();
	try {
		if (locale !== baseLocale) await useLocale(locale, false);
	} finally {
		reveal();
	}
}

export function reveal() {
	document.documentElement.removeAttribute('data-pending');
}
