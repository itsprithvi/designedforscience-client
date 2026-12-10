import { describe, expect, it } from 'vitest';
import { placementTransform } from './placement';

describe('placementTransform', () => {
	it('is null for an unplaced entity', () => {
		expect(placementTransform({ type: 'x' })).toBeNull();
	});
	it('moves, turns counter-clockwise about a pivot, and flips', () => {
		expect(placementTransform({ type: 'x', tx: 10, turn: 90, origin: [100, 50] })).toBe(
			'translate(10 0) translate(100 50) rotate(-90) translate(-100 -50)'
		);
		expect(placementTransform({ type: 'x', flipX: -1, origin: [5, 5] })).toBe(
			'translate(0 0) translate(5 5) scale(-1 1) translate(-5 -5)'
		);
	});
});
