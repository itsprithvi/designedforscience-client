import { error } from '@sveltejs/kit';
import { courses } from '#lib/courses.ts';
import { SITES } from '#lib/site.ts';
import type { NextUp } from '#lib/player/place.ts';
import type { EntryGenerator, PageLoad } from './$types';

/** Pre-render one page per case study; the step is in the address (?step=). */
export const entries: EntryGenerator = () =>
	SITES.flatMap((site) => courses[site].allCases().map((c) => ({ site, case: c.lesson.id })));

export const load: PageLoad = async ({ params }) => {
	const course = courses[params.site];
	const caseStudy = course.getCase(params.case);
	if (!caseStudy || course.isIdea(caseStudy.lesson.id)) error(404, 'Case study not found');

	const n = course.nextCase(caseStudy.lesson.id);
	const next: Extract<NextUp, { kind: 'case' }> | undefined = n && {
		kind: 'case',
		site: params.site,
		id: n.lesson.id,
		title: n.lesson.title
	};
	// Only this case study's content is downloaded.
	const { lesson } = await course.loadCase(caseStudy.lesson.id);
	return { caseStudy, meta: caseStudy.lesson, lesson, next };
};
