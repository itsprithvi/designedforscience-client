import { describe, expect, it } from 'vitest';
import { composeRegistry, defineKit, defineRenderer } from './kit';

const noop = defineRenderer(() => {});

describe('composeRegistry', () => {
	it('merges kits', () => {
		const r = composeRegistry(defineKit('a', { dot: noop }), defineKit('b', { line: noop }));
		expect(Object.keys(r).sort()).toEqual(['dot', 'line']);
	});

	it('rejects two kits claiming the same type', () => {
		expect(() =>
			composeRegistry(defineKit('a', { dot: noop }), defineKit('b', { dot: noop }))
		).toThrow(/both "a" and "b"/);
	});
});
