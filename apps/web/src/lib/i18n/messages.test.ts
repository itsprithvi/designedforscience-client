/*
 * Interface text: every language has a file, no empty strings, and the same
 * {placeholders} as English (missing or extra keys are type errors already).
 */
import { describe, expect, test } from 'vitest';
import en from './messages/en.ts';
import { locales } from './runtime.ts';

const files = import.meta.glob<Record<string, string>>('./messages/*.ts', {
	eager: true,
	import: 'default'
});
const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(' ');

test('every language has a message file', () => {
	expect(locales.filter((l) => !files[`./messages/${l}.ts`])).toEqual([]);
});

describe.each(locales.filter((l) => l !== 'en'))('%s', (locale) => {
	const table = files[`./messages/${locale}.ts`] ?? {};
	test('no empty strings', () => {
		expect(Object.entries(table).filter(([, v]) => !v.trim())).toEqual([]);
	});
	test('same placeholders as English', () => {
		const bad = (Object.keys(en) as (keyof typeof en)[]).filter(
			(k) => placeholders(table[k] ?? '') !== placeholders(en[k])
		);
		expect(bad).toEqual([]);
	});
});
