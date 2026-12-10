/*
 * @dfs/content/full: building a course's full catalog (every lesson with its
 * steps, validated) and the generators and checks that need it. For course
 * packages, tests and dev tools; the web app uses the light catalog.
 */
export * from './schema';
export {
	buildCourse,
	layerModules,
	type Course,
	type CourseSources,
	type CaseCategoryEntry,
	type LessonRef
} from './catalog';
export { registry, kits } from './registry';
export {
	initialVars,
	resolveStep,
	sampleVars,
	snapValue,
	tapped,
	asksQuestion,
	answeredVars,
	quizOf
} from './live';
export { localizer, walkLesson, type ContentStrings, type Localizer } from './i18n';
export { sourceStrings } from './i18n-source';
export { englishFile, localeFile } from './i18n-file';
export { buildManifest, manifestFile } from './manifest-file';
export { onStage, roughBox } from './bounds';
