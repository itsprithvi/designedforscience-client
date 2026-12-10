import type { LessonInput } from '../../schema';

/**
 * Sort coded lessons into course-map order. Lessons not yet coded are
 * skipped; a coded lesson missing from the order is an error.
 */
export function inMapOrder(lessons: LessonInput[], order: string[]): LessonInput[] {
	const rank = new Map(order.map((id, i) => [id, i]));
	for (const l of lessons)
		if (!rank.has(l.id)) throw new Error(`Lesson "${l.id}" is not in this module's order list`);
	return [...lessons].sort((a, b) => rank.get(a.id)! - rank.get(b.id)!);
}
