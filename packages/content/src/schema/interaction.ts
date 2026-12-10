import { z } from 'zod';
import type { Scene } from '@dfs/engine';

/*
 * Interactions inside a step. A step may have one `predict` (answer before
 * the reveal) and one `interact` control. Controls write named variables;
 * the step's `live(vars)` function turns them into the scene and metrics.
 */

export const predictSchema = z
	.object({
		question: z.string(),
		choices: z
			.array(
				z.object({
					text: z.string(),
					correct: z.boolean().optional(),
					/** Shown when this wrong choice is picked. */
					hint: z.string().optional()
				})
			)
			.min(2)
			.max(4),
		/** Shown once the right answer is picked. */
		explain: z.string().optional()
	})
	.refine((p) => p.choices.filter((c) => c.correct).length === 1, {
		message: 'predict needs exactly one correct choice'
	});

const key = z.string().regex(/^[a-zA-Z]\w*$/, 'variable names are identifiers');

export const sliderSchema = z.object({
	kind: z.literal('slider'),
	controls: z
		.array(
			z
				.object({
					key,
					label: z.string(),
					min: z.number(),
					max: z.number(),
					step: z.number().positive().default(1),
					value: z.number(),
					/**
					 * Only these values (ascending), e.g. [0, 30, 45, 60, 90]. The slider
					 * then moves stop by stop; min/max must be the first and last stop.
					 */
					snaps: z.array(z.number()).min(2).optional()
				})
				.refine((c) => c.min < c.max && c.value >= c.min && c.value <= c.max, {
					message: 'slider needs min < max and min ≤ value ≤ max'
				})
				.refine(
					(c) =>
						!c.snaps ||
						(c.snaps.every((v, i, a) => i === 0 || v > a[i - 1]!) &&
							c.snaps[0] === c.min &&
							c.snaps.at(-1) === c.max &&
							c.snaps.includes(c.value)),
					{ message: 'slider snaps must ascend, start at min, end at max and include value' }
				)
		)
		.min(1)
		.max(2)
});

export const toggleSchema = z
	.object({
		kind: z.literal('toggle'),
		key,
		label: z.string().optional(),
		options: z
			.array(z.object({ value: z.string(), label: z.string() }))
			.min(2)
			.max(4),
		value: z.string()
	})
	.refine((t) => t.options.some((o) => o.value === t.value), {
		message: 'toggle value must be one of its options'
	});

export const inputSchema = z.object({
	kind: z.literal('input'),
	prompt: z.string(),
	answer: z.number(),
	tolerance: z.number().nonnegative().default(0),
	/** Specific hints for known wrong answers. */
	hints: z.array(z.object({ values: z.array(z.number()).min(1), text: z.string() })).default([]),
	/** Hint for any other wrong answer. */
	otherHint: z.string().optional()
});

/** One draggable axis: the variable it writes, its range and snap step (0 = smooth). */
const dragAxis = z
	.object({
		key,
		min: z.number(),
		max: z.number(),
		step: z.number().nonnegative().default(1),
		value: z.number()
	})
	.refine((a) => a.min < a.max && a.value >= a.min && a.value <= a.max, {
		message: 'drag axis needs min < max and min ≤ value ≤ max'
	});

/** Data → scene mapping of a graph (same fields as the kit's Frame). */
const frameSchema = z.object({
	x: z.number(),
	y: z.number(),
	w: z.number().positive(),
	h: z.number().positive(),
	xmin: z.number(),
	xmax: z.number(),
	ymin: z.number(),
	ymax: z.number()
});

/**
 * Custom pointer mapping for handles that move along a curve, circle or
 * inside a region: scene point → variable values (they are then clamped
 * and snapped to the handle's axes).
 */
export type ProjectFn = (p: { x: number; y: number }) => Record<string, number>;

export const dragHandleSchema = z
	.object({
		/** Id of the scene entity the learner grabs. */
		target: z.string(),
		/** Accessible name, e.g. "point P". */
		label: z.string(),
		x: dragAxis.optional(),
		y: dragAxis.optional(),
		/** Values are graph coordinates on this frame. Without it they are scene units. */
		frame: frameSchema.optional(),
		project: z.custom<ProjectFn>((v) => typeof v === 'function').optional()
	})
	.refine((h) => h.x || h.y, { message: 'a drag handle needs an x and/or y axis' });

export const dragSchema = z.object({
	kind: z.literal('drag'),
	handles: z.array(dragHandleSchema).min(1).max(12)
});

/**
 * Tap scene items. `one`: the variable holds the last tapped id. `many`:
 * taps toggle ids in a comma-separated set. With `answer`, wrong taps show a
 * hint instead, and tapping the answer (all of it, for `many`) sets `revealed`.
 */
export const tapSchema = z.object({
	kind: z.literal('tap'),
	key,
	/** What to do, shown beside the picture (e.g. "Tap the next node to work out"). */
	label: z.string(),
	targets: z.array(z.string()).min(1),
	mode: z.enum(['one', 'many']).default('one'),
	answer: z.array(z.string()).optional(),
	hints: z.array(z.object({ targets: z.array(z.string()).min(1), text: z.string() })).default([]),
	otherHint: z.string().optional()
});

export const interactSchema = z.discriminatedUnion('kind', [
	sliderSchema,
	toggleSchema,
	inputSchema,
	dragSchema,
	tapSchema
]);

export type DragHandle = z.infer<typeof dragHandleSchema>;

/** Values the controls hold. `revealed` turns true once a predict/input is answered. */
export type Vars = Record<string, number | string | boolean> & { revealed: boolean };
export type Metrics = Record<string, string | number>;
export interface LiveResult {
	scene?: Scene;
	metrics?: Metrics;
}
/** Computes the scene/metrics from the current control values. Runs on every change. */
export type LiveFn = (vars: Vars) => LiveResult;

export const liveSchema = z.custom<LiveFn>(
	(v) => typeof v === 'function',
	'live must be a function'
);

export type Predict = z.infer<typeof predictSchema>;
export type Interact = z.infer<typeof interactSchema>;
export type InteractInput = z.input<typeof interactSchema>;
