import { error } from '@sveltejs/kit';
import { courses } from '#lib/courses.ts';
import { SITES } from '#lib/site.ts';
import type { NextUp } from '#lib/player/place.ts';
import type { EntryGenerator, PageLoad } from './$types';

/** Pre-render one quiz page per lesson (a layer's opening puzzle has none). */
export const entries: EntryGenerator = () =>
	SITES.flatMap((site) =>
		courses[site]
			.allLessons()
			.filter((r) => !r.hook)
			.map(({ module, lesson }) => ({ site, module: module.id, lesson: lesson.id }))
	);

export const load: PageLoad = async ({ params }) => {
	const course = courses[params.site];
	const ref = course.findLesson(params.module, params.lesson);
	if (!ref || ref.hook) error(404, 'Quiz not found');

	// After the quiz: the module's next lesson, or (after its last lesson) the module quiz.
	const n = course.nextLesson(ref.lesson.id);
	const next: NextUp =
		n && n.module.id === ref.module.id && !n.hook
			? {
					kind: 'course',
					site: params.site,
					module: n.module.id,
					lesson: n.lesson.id,
					title: n.lesson.title
				}
			: { kind: 'module-quiz', site: params.site, module: ref.module.id, title: ref.module.title };
	const lesson = await course.loadLesson(ref.lesson.id);
	return { ...ref, meta: ref.lesson, lesson, next };
};
