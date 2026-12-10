/*
 * The site's languages and the one currently shown. Pages are pre-built in
 * English (the base); the browser switches with `setLocale`
 * (locale.svelte.ts does that and re-renders). On the server the locale is
 * always English.
 */
export const baseLocale = 'en';

/** In picker order. Each needs messages/<locale>.ts and packages/content/src/i18n/<locale>.ts. */
export const locales = [
	'en',
	'hi',
	'bn',
	'te',
	'mr',
	'ta',
	'gu',
	'kn',
	'ml',
	'pa',
	'or',
	'ur',
	'ar',
	'es',
	'fr',
	'de',
	'pt',
	'ru',
	'zh',
	'ja',
	'ko',
	'id',
	'tr'
] as const;

export type Locale = (typeof locales)[number];

export const isLocale = (value: unknown): value is Locale =>
	(locales as readonly unknown[]).includes(value);

let current: Locale = baseLocale;

export const getLocale = (): Locale => current;

/** Only changes what `getLocale` returns; use `useLocale` (locale.svelte.ts) to switch the page. */
export function setLocale(locale: Locale) {
	current = locale;
}

/** Languages written right to left. Keep in step with the script in app.html. */
const rightToLeft = new Set<Locale>(['ar', 'ur']);

export const getTextDirection = (locale: Locale = current) =>
	rightToLeft.has(locale) ? 'rtl' : 'ltr';
