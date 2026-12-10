/*
 * @dfs/course-chemistry/full: every chemistry lesson loaded at once, fully validated.
 * For tests and dev tools (layout QA, contact sheet); the web app uses the
 * light catalog (index.ts), which loads lessons on demand.
 */
import { buildCourse } from '@dfs/content/full';
import { caseCategoryInfo, caseSources } from './cases';
import { subjectSources } from './subjects';

export const course = buildCourse({
	site: 'chemistry',
	subjects: subjectSources,
	cases: caseSources,
	categories: caseCategoryInfo
});
