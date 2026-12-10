import { lerp } from './motion';
import type { Entity, Scene } from './types';

export interface SceneDiff {
	enter: string[];
	exit: string[];
	move: string[];
	same: string[];
}

const isEqual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Classify entity ids between two scenes. An id whose `type` changed exits and re-enters. */
export function diffScenes(from: Scene | null, to: Scene): SceneDiff {
	const prev = from?.entities ?? {};
	const next = to.entities;
	const out: SceneDiff = { enter: [], exit: [], move: [], same: [] };

	for (const id of Object.keys(prev)) {
		const n = next[id];
		if (!n || n.type !== prev[id]!.type) out.exit.push(id);
	}
	for (const [id, n] of Object.entries(next)) {
		const p = prev[id];
		if (!p || p.type !== n.type) out.enter.push(id);
		else if (isEqual(p, n)) out.same.push(id);
		else out.move.push(id);
	}
	return out;
}

/**
 * Blend two versions of an entity. Numbers (and arrays of numbers of equal
 * length) interpolate; everything else switches at t = 0.5.
 */
export function interpolate<E extends Entity>(a: E, b: E, t: number): E {
	const out: Record<string, unknown> = {};
	for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
		const x = a[key];
		const y = b[key];
		if (typeof x === 'number' && typeof y === 'number') out[key] = lerp(x, y, t);
		else if (isNumbers(x) && isNumbers(y) && x.length === y.length)
			out[key] = x.map((v, i) => lerp(v, y[i] ?? v, t));
		else out[key] = t < 0.5 ? (x ?? y) : (y ?? x);
	}
	return out as E;
}

const isNumbers = (a: unknown): a is number[] =>
	Array.isArray(a) && a.every((v) => typeof v === 'number');
