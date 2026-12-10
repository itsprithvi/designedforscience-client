import { describe, expect, test } from 'vitest';
import cases from '../testdata/merge-cases.json' with { type: 'json' };
import { changedFrom, mergeMaps, mergeRow } from './merge';
import type { ProgressRow } from './api';

type Case = { name: string; a: ProgressRow | null; b: ProgressRow | null; want: ProgressRow };

describe('mergeRow (shared cases)', () => {
	test.each((cases as { cases: Case[] }).cases)('$name', ({ a, b, want }) => {
		expect(mergeRow(a ?? undefined, b ?? undefined)).toEqual(want);
	});
});

test('mergeMaps covers lessons from both sides; changedFrom lists what the server lacks', () => {
	const row = (last: number, at: string): ProgressRow => ({
		version: 1,
		seen: [last],
		last,
		completedAt: null,
		updatedAt: at
	});
	const local = { a: row(2, '2026-01-02'), b: row(1, '2026-01-01') };
	const remote = { b: row(1, '2026-01-01'), c: row(3, '2026-01-03') };
	const merged = mergeMaps(local, remote);
	expect(Object.keys(merged).sort()).toEqual(['a', 'b', 'c']);
	expect(Object.keys(changedFrom(merged, remote))).toEqual(['a']);
});
