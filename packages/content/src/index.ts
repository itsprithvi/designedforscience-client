/*
 * @dfs/content: what every course shares. The lesson schema, the light
 * catalog builder (meta.ts), the renderer registry, live-step helpers and
 * translation helpers. Framework-free.
 *
 * The lessons themselves live in the course packages
 * (@dfs/course-math, @dfs/course-physics, @dfs/course-chemistry), which each
 * export a catalog built here. Tests and dev tools that need every lesson
 * at once use @dfs/content/full and a course's /full entry.
 */
export * from './schema';
export {
	createCatalog,
	layerModules,
	IDEAS,
	type Catalog,
	type CatalogSources,
	type LessonMeta,
	type ModuleMeta,
	type LayerMeta,
	type SubjectMeta,
	type CaseMeta,
	type CaseCategoryInfo,
	type LessonRef,
	type Manifest
} from './meta';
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
export { localizer, type ContentStrings, type Localizer } from './i18n';
