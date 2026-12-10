import { z } from 'zod';
import { id } from './common';
import { lessonSchema } from './lesson';

/**
 * Where a case study sits in its course's gallery. Each course (math,
 * physics, chemistry) lists its own categories in its cases/index.ts, and
 * buildCourse() checks every case uses one of them.
 */
export const caseCategorySchema = id;

/**
 * A case study: real-world science, played like a lesson. `uses` names the
 * course lessons whose ideas it uses (shown as links, and they set its level).
 */
export const caseStudySchema = z.object({
	category: caseCategorySchema,
	uses: z.array(id).min(1),
	lesson: lessonSchema
});

export type CaseCategory = z.infer<typeof caseCategorySchema>;
export type CaseStudy = z.infer<typeof caseStudySchema>;
export type CaseStudyInput = z.input<typeof caseStudySchema>;
