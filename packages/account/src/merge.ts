/*
 * Merging lesson progress from two places (this browser and the server).
 * The Go server applies the same rules; both are tested against the same
 * cases (merge-cases.json, kept identical in designedforscience-server/testdata).
 *
 * Per lesson:
 * - different versions: the newer lesson version wins outright (the lesson
 *   was rewritten, so old step numbers mean nothing);
 * - same version: steps seen are combined, `last` comes from whichever side
 *   changed most recently, the earliest completion is kept, and
 *   `updatedAt` is the later of the two.
 */
import type { ProgressMap, ProgressRow } from './api';

export function mergeRow(a: ProgressRow | undefined, b: ProgressRow | undefined): ProgressRow {
	if (!a) return b!;
	if (!b) return a;
	if (a.version !== b.version) return a.version > b.version ? a : b;
	const newer = a.updatedAt >= b.updatedAt ? a : b;
	const done = [a.completedAt, b.completedAt].filter((t): t is string => t !== null).sort();
	return {
		version: a.version,
		seen: [...new Set([...a.seen, ...b.seen])].sort((x, y) => x - y),
		last: newer.last,
		completedAt: done[0] ?? null,
		updatedAt: newer.updatedAt
	};
}

export function mergeMaps(a: ProgressMap, b: ProgressMap): ProgressMap {
	const out: ProgressMap = {};
	for (const id of new Set([...Object.keys(a), ...Object.keys(b)]))
		out[id] = mergeRow(a[id], b[id]);
	return out;
}

/** Rows of `merged` that differ from `remote` (what the server still needs). */
export function changedFrom(merged: ProgressMap, remote: ProgressMap): ProgressMap {
	const out: ProgressMap = {};
	for (const [id, row] of Object.entries(merged))
		if (JSON.stringify(row) !== JSON.stringify(remote[id])) out[id] = row;
	return out;
}
