/*
 * Designed for Science: one site, five courses. Math, physics, chemistry,
 * botany and zoology live at designedforscience.com/math, /physics,
 * /chemistry, /botany and /zoology; the home
 * page, support, contact and policy pages are shared.
 *
 * Business details are shown on the policy pages.
 * There is no public email address: people write through the contact form,
 * which the server forwards to REPORT_TO. Fill in the [FILL IN] values
 * before launch. Support payment details: src/lib/support/support.ts.
 * Secrets (keys) live on the server, in designedforscience-server's .env.
 */

/** The courses, in the order the site shows them. Keep app.html's list in step. */
export const SITES = ['math', 'physics', 'chemistry', 'botany', 'zoology'] as const;
export type SiteId = (typeof SITES)[number];
export const isSite = (s: string | undefined): s is SiteId => SITES.includes(s as SiteId);

/** The backend's site for sign-in and the account (one account covers every course). */
export const MEMBERSHIP = 'science';

/** The live address, without a trailing slash. */
export const ORIGIN = 'https://designedforscience.com';

/** Each course's brand colour (as --brand in tokens.css, light theme). */
export const siteColor: Record<SiteId | 'science', string> = {
	science: '#4a3fb0',
	math: '#1d5fae',
	physics: '#b8541c',
	chemistry: '#1f8a5b',
	botany: '#527722',
	zoology: '#953a23'
};

export const business = {
	/** Legal or trading name on receipts and terms. */
	name: 'Designed for Science',
	phone: '[FILL IN: optional phone]',
	address: '[FILL IN: city, state, country]'
};

/** True while a value above still needs filling in. */
export const isPlaceholder = (v: string) => v.startsWith('[FILL IN');
