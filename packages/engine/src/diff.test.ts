import { describe, expect, it } from 'vitest';
import { diffScenes, interpolate } from './diff';

describe('diffScenes', () => {
	it('classifies enter, exit, move and same', () => {
		const a = {
			entities: {
				keep: { type: 'dot', x: 1 },
				gone: { type: 'dot', x: 2 },
				moved: { type: 'dot', x: 3 }
			}
		};
		const b = {
			entities: {
				keep: { type: 'dot', x: 1 },
				moved: { type: 'dot', x: 9 },
				fresh: { type: 'dot', x: 0 }
			}
		};
		expect(diffScenes(a, b)).toEqual({
			enter: ['fresh'],
			exit: ['gone'],
			move: ['moved'],
			same: ['keep']
		});
	});

	it('treats a type change as exit + enter', () => {
		const d = diffScenes(
			{ entities: { a: { type: 'dot' } } },
			{ entities: { a: { type: 'text' } } }
		);
		expect(d.exit).toEqual(['a']);
		expect(d.enter).toEqual(['a']);
	});

	it('enters everything on the first scene', () => {
		expect(diffScenes(null, { entities: { a: { type: 'dot' } } }).enter).toEqual(['a']);
	});
});

describe('interpolate', () => {
	it('tweens numbers and numeric arrays, switches other values at midpoint', () => {
		const a = { type: 'dot', x: 0, pts: [0, 10], label: 'A' };
		const b = { type: 'dot', x: 10, pts: [10, 20], label: 'B' };
		expect(interpolate(a, b, 0.25)).toEqual({ type: 'dot', x: 2.5, pts: [2.5, 12.5], label: 'A' });
		expect(interpolate(a, b, 0.75).label).toBe('B');
	});
});
