/** Easing curves (same family as the reference engine). */
export const ease = {
	linear: (t: number) => t,
	out: (t: number) => 1 - (1 - t) ** 3,
	inOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
	back: (t: number) => 1 + 2.35 * (t - 1) ** 3 + 1.35 * (t - 1) ** 2
} as const;

/** Phase durations in ms. A step change runs exit → move → enter. */
export const timing = {
	exit: 420,
	move: 820,
	enter: 680,
	stagger: 130,
	/** Longest the whole staggered cascade may take (ms), however many items enter. */
	staggerBudget: 900
} as const;

export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Progress (0..1) of a phase that starts at `start` and lasts `duration`. */
export const phase = (elapsed: number, start: number, duration: number) =>
	duration <= 0 ? 1 : clamp01((elapsed - start) / duration);
