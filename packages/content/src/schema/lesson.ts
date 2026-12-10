import { z } from 'zod';
import { id, levelSchema } from './common';
import { sceneSchema } from './scene';
import { interactSchema, liveSchema, predictSchema } from './interaction';

export const chapterSchema = z.enum([
	'problem',
	'explore',
	'derive',
	'prove',
	'predict',
	'insight',
	'technique',
	'recap'
]);

export const calloutSchema = z.object({
	kind: z.enum(['insight', 'tip', 'warn', 'concept', 'next']),
	text: z.string()
});

export const stepSchema = z.object({
	/** Label in the step strip. */
	short: z.string().max(24),
	chapter: chapterSchema,
	title: z.string(),
	/** Paragraphs. Trusted, authored HTML (only simple tags such as <b>, <i>, <ul>). */
	body: z.array(z.string()).min(1),
	callout: calloutSchema.optional(),
	changes: z.array(z.string()).optional(),
	metrics: z.record(z.string(), z.union([z.string(), z.number()])).optional(),
	scene: sceneSchema,
	/**
	 * Paragraphs shown only after a predict or typed answer is solved. On
	 * such steps the callout and "What changed" also wait for the reveal,
	 * so nothing gives the answer away early.
	 */
	revealBody: z.array(z.string()).optional(),
	/** Ask before revealing. Sets `vars.revealed` once answered correctly. */
	predict: predictSchema.optional(),
	/** One control (slider/toggle/input) bound to variables. */
	interact: interactSchema.optional(),
	/** Scene/metrics as a function of the control values; overrides `scene`/`metrics` when present. */
	live: liveSchema.optional()
});

/**
 * A quiz question, asked at the end of a lesson (and mixed into its module's
 * quiz). Lessons don't ask questions mid-lesson any more: their predict and
 * typed-answer steps play through showing the answer, and become quiz
 * questions too (quizOf in live.ts).
 */
export const quizQuestionSchema = z.union([
	z.object({
		kind: z.literal('choice'),
		question: z.string(),
		choices: z
			.array(z.object({ text: z.string(), correct: z.boolean().optional() }))
			.min(2)
			.max(5),
		/** Shown after answering: why the right answer is right. */
		explain: z.string().optional()
	}),
	z.object({
		kind: z.literal('number'),
		question: z.string(),
		answer: z.number(),
		tolerance: z.number().nonnegative().default(0),
		/** Shown after the answer box, e.g. "cm" or "kg". */
		unit: z.string().optional(),
		explain: z.string().optional()
	})
]);

export const lessonSchema = z
	.object({
		id,
		title: z.string(),
		summary: z.string(),
		minutes: z.number().int().positive(),
		/** The layer of the lesson's module (beginner, intermediate, advanced). */
		level: levelSchema,
		/** Bump when a lesson is rewritten so progress can tell versions apart. */
		version: z.number().int().positive(),
		/** Lesson ids (anywhere in the catalog) to finish first. */
		requires: z.array(id).default([]),
		metrics: z.array(z.object({ key: z.string(), label: z.string() })).default([]),
		goals: z.array(z.object({ text: z.string(), step: z.number().int().positive() })).default([]),
		steps: z.array(stepSchema).min(1),
		/** Extra quiz questions, after the ones taken from the lesson's own steps. */
		quiz: z.array(quizQuestionSchema).default([])
	})
	.superRefine((lesson, ctx) => {
		lesson.goals.forEach((g, i) => {
			if (g.step > lesson.steps.length)
				ctx.addIssue({
					code: 'custom',
					path: ['goals', i, 'step'],
					message: `goal points to step ${g.step}, lesson has ${lesson.steps.length}`
				});
		});
		lesson.steps.forEach((s, i) => {
			const k = s.interact?.kind;
			if ((k === 'slider' || k === 'toggle' || k === 'drag' || k === 'tap') && !s.live)
				ctx.addIssue({
					code: 'custom',
					path: ['steps', i, 'live'],
					message: 'a slider, toggle, drag or tap needs a live() function to show its effect'
				});
		});
		lesson.quiz.forEach((q, i) => {
			if (q.kind === 'choice' && q.choices.filter((c) => c.correct).length !== 1)
				ctx.addIssue({
					code: 'custom',
					path: ['quiz', i, 'choices'],
					message: 'a quiz choice question needs exactly one correct choice'
				});
		});
		const keys = new Set(lesson.metrics.map((m) => m.key));
		lesson.steps.forEach((s, i) => {
			for (const k of Object.keys(s.metrics ?? {}))
				if (!keys.has(k))
					ctx.addIssue({
						code: 'custom',
						path: ['steps', i, 'metrics', k],
						message: `metric "${k}" is not declared on the lesson`
					});
		});
	});

export type Lesson = z.infer<typeof lessonSchema>;
export type LessonInput = z.input<typeof lessonSchema>;
export type Step = z.infer<typeof stepSchema>;
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;
export type QuizQuestionInput = z.input<typeof quizQuestionSchema>;
export type Chapter = z.infer<typeof chapterSchema>;
