// A fully static site: every page is pre-rendered at build time, in English.
// Other languages are swapped in by the browser (#lib/i18n/locale.svelte.ts).
export const prerender = true;
export const trailingSlash = 'never';
