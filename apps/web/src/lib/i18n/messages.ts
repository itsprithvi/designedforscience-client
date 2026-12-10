/*
 * Interface text: `m.back()`, `m.step_of({ step, total })`. The English is
 * messages/en.ts; each language is messages/<locale>.ts with the same keys
 * (a type error otherwise). Only the current language's file is
 * downloaded, by `loadMessages` (called from locale.svelte.ts). Each
 * message's {placeholders} become typed parameters.
 */
import en, { type MessageKey } from './messages/en.ts';
import { baseLocale, getLocale, type Locale } from './runtime.ts';

type Table = Record<MessageKey, string>;

/** The {names} in a message, e.g. "Step {step} / {total}" → "step" | "total". */
type Params<S extends string> = S extends `${string}{${infer P}}${infer Rest}`
	? P | Params<Rest>
	: never;
type Message<S extends string> = [Params<S>] extends [never]
	? () => string
	: (params: Record<Params<S>, string | number>) => string;
export type Messages = { [K in MessageKey]: Message<(typeof en)[K]> };

const files = import.meta.glob<Table>(['./messages/*.ts', '!./messages/en.ts'], {
	import: 'default'
});
const tables = new Map<Locale, Table>([[baseLocale, en]]);

/** Fetch a language's interface text (once). */
export async function loadMessages(locale: Locale) {
	if (tables.has(locale)) return;
	const file = files[`./messages/${locale}.ts`];
	if (file) tables.set(locale, await file());
}

const fill = (text: string, params?: Record<string, string | number>) =>
	params ? text.replace(/\{(\w+)\}/g, (all, name: string) => String(params[name] ?? all)) : text;

export const m = Object.fromEntries(
	(Object.keys(en) as MessageKey[]).map((key) => [
		key,
		(params?: Record<string, string | number>) =>
			fill(tables.get(getLocale())?.[key] || en[key], params)
	])
) as unknown as Messages;
