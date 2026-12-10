import { error } from '@sveltejs/kit';
import { courses } from '#lib/courses.ts';
import { SITES } from '#lib/site.ts';
import type { EntryGenerator, PageLoad } from './$types';

/** Pre-render one big quiz page per module. Its questions load in the browser. */
export const entries: EntryGenerator = () =>
	SITES.flatMap((site) =>
		courses[site].subjects.flatMap((s) => s.modules.map((mod) => ({ site, module: mod.id })))
	);

export const load: PageLoad = ({ params }) => {
	const course = courses[params.site];
	for (const subject of course.subjects) {
		const i = subject.modules.findIndex((mod) => mod.id === params.module);
		if (i < 0) continue;
		const nextModule = subject.modules[i + 1];
		return { subject, module: subject.modules[i], nextModule };
	}
	error(404, 'Quiz not found');
};
