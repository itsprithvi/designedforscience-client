import { error } from '@sveltejs/kit';
import { courses } from '#lib/courses.ts';
import { SITES } from '#lib/site.ts';
import type { NextUp } from '#lib/player/place.ts';
import type { EntryGenerator, PageLoad } from './$types';

/** Pre-render one page per big idea; the step is in the address (?step=). */
export const entries: EntryGenerator = () =>
	SITES.flatMap((site) => courses[site].allIdeas().map((c) => ({ site, idea: c.lesson.id })));

export const load: PageLoad = async ({ params }) => {
	const course = courses[params.site];
	const idea = course.getCase(params.idea);
	if (!idea || !course.isIdea(idea.lesson.id)) error(404, 'Big idea not found');

	const n = course.nextCase(idea.lesson.id);
	const next: Extract<NextUp, { kind: 'case' }> | undefined = n && {
		kind: 'case',
		site: params.site,
		id: n.lesson.id,
		title: n.lesson.title,
		idea: true
	};
	// Only this big idea's content is downloaded.
	const { lesson } = await course.loadCase(idea.lesson.id);
	return { caseStudy: idea, meta: idea.lesson, lesson, next };
};
