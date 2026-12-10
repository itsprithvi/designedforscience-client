import { z } from 'zod';
import { id, levels, levelSchema } from './common';
import { lessonSchema } from './lesson';

export const moduleColor = z.enum(['sand', 'green', 'violet', 'orange', 'blue', 'teal', 'pink']);

/** A module is an ordered group of lessons inside one subject. */
export const moduleSchema = z
	.object({
		id,
		/** Two-digit display number ("01"). */
		num: z.string().regex(/^\d{2}$/),
		title: z.string(),
		color: moduleColor,
		/** The layer this module belongs to; every lesson in it has this level. */
		layer: levelSchema,
		lessons: z.array(lessonSchema).min(1)
	})
	.superRefine((m, ctx) => {
		m.lessons.forEach((l, i) => {
			if (l.level !== m.layer)
				ctx.addIssue({
					code: 'custom',
					path: ['lessons', i, 'level'],
					message: `lesson "${l.id}" is "${l.level}" but its module is in the "${m.layer}" layer`
				});
		});
	});

/**
 * A layer of a subject: Beginner, Intermediate or Advanced. It opens with a
 * hook, a short playable puzzle that shows what the layer will teach.
 */
export const layerSchema = z.object({
	id: levelSchema,
	title: z.string(),
	/** One line under the layer heading on the course map. */
	summary: z.string(),
	/** The opening puzzle. Free, no prerequisites; its level is the layer. */
	hook: lessonSchema
});

/** A subject (math, later physics, chemistry…): layers, then modules in course order. */
export const subjectSchema = z
	.object({
		id,
		title: z.string(),
		summary: z.string(),
		layers: z.array(layerSchema).min(1),
		modules: z.array(moduleSchema).min(1)
	})
	.superRefine((s, ctx) => {
		const rank = (l: string) => levels.indexOf(l as (typeof levels)[number]);
		s.layers.forEach((l, i) => {
			if (i > 0 && rank(l.id) <= rank(s.layers[i - 1]!.id))
				ctx.addIssue({ code: 'custom', path: ['layers', i], message: 'layers out of order' });
			if (l.hook.level !== l.id)
				ctx.addIssue({
					code: 'custom',
					path: ['layers', i, 'hook', 'level'],
					message: `hook "${l.hook.id}" must have level "${l.id}"`
				});
			if (l.hook.requires.length)
				ctx.addIssue({
					code: 'custom',
					path: ['layers', i, 'hook', 'requires'],
					message: 'a hook has no prerequisites'
				});
		});
		const ids = new Set(s.layers.map((l) => l.id));
		s.modules.forEach((m, i) => {
			if (!ids.has(m.layer))
				ctx.addIssue({
					code: 'custom',
					path: ['modules', i, 'layer'],
					message: `module "${m.id}" is in layer "${m.layer}", which this subject does not have`
				});
			// Modules run through the layers in order: all beginner, then intermediate…
			if (i > 0 && rank(m.layer) < rank(s.modules[i - 1]!.layer))
				ctx.addIssue({
					code: 'custom',
					path: ['modules', i, 'layer'],
					message: `module "${m.id}" (${m.layer}) comes after a later-layer module`
				});
		});
	});

export type CourseModule = z.infer<typeof moduleSchema>;
export type ModuleInput = z.input<typeof moduleSchema>;
export type Layer = z.infer<typeof layerSchema>;
export type LayerInput = z.input<typeof layerSchema>;
export type Level = z.infer<typeof levelSchema>;
export type Subject = z.infer<typeof subjectSchema>;
export type SubjectInput = z.input<typeof subjectSchema>;
export type ModuleColor = z.infer<typeof moduleColor>;
