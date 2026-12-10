import { error } from '@sveltejs/kit';
import { courses } from '#lib/courses.ts';
import { SITES } from '#lib/site.ts';
import type { NextUp } from '#lib/player/place.ts';
import type { EntryGenerator, PageLoad } from './$types';

/** Pre-render one page per lesson; the step is in the address (?step=). */
export const entries: EntryGenerator = () =>
	SITES.flatMap((site) =>
		courses[site].allLessons().map(({ module, lesson }) => ({
			site,
			module: module.id,
			lesson: lesson.id
		}))
	);

export const load: PageLoad = async ({ params }) => {
	const course = courses[params.site];
	const ref = course.findLesson(params.module, params.lesson);
	if (!ref) error(404, 'Lesson not found');

	// After a lesson's last step comes its quiz; a layer's opening puzzle has
	// none, so it leads straight on to the next lesson.
	const n = course.nextLesson(ref.lesson.id);
	const next: NextUp | undefined = !ref.hook
		? {
				kind: 'quiz',
				site: params.site,
				module: ref.module.id,
				lesson: ref.lesson.id,
				title: ref.lesson.title
			}
		: n && {
				kind: 'course',
				site: params.site,
				module: n.module.id,
				lesson: n.lesson.id,
				title: n.lesson.title
			};
	// Only this lesson's content is downloaded; the menus use the light catalog.
	const lesson = await course.loadLesson(ref.lesson.id);
	return { ...ref, meta: ref.lesson, lesson, next };
};
