/*
 * The light catalog the web app uses for one course: every subject, layer,
 * module, lesson and case study with its title, summary, length and level,
 * but not its steps. A lesson's full content (steps, pictures, text) is
 * fetched only when it is opened, with `loadLesson` / `loadCase`, so the
 * first visit doesn't download the whole course.
 *
 * Each course package builds one with createCatalog() from its generated
 * manifest.ts (packages/courses/<site>/src/index.ts).
 */
import {
	caseStudySchema,
	lessonSchema,
	type CaseStudy,
	type CourseModule,
	type Layer,
	type Lesson,
	type Level,
	type Subject
} from './schema';

/** What menus and cards need to know about a lesson. */
export type LessonMeta = Pick<
	Lesson,
	'id' | 'title' | 'summary' | 'minutes' | 'level' | 'version' | 'requires'
> & {
	stepCount: number;
	/** Playable without signing in (puzzles, the course's first lesson, case studies). */
	open: boolean;
};
export type ModuleMeta = Omit<CourseModule, 'lessons'> & { lessons: LessonMeta[] };
export type LayerMeta = Omit<Layer, 'hook'> & { hook: LessonMeta };
export type SubjectMeta = Omit<Subject, 'layers' | 'modules'> & {
	layers: LayerMeta[];
	modules: ModuleMeta[];
};
export type CaseMeta = Omit<CaseStudy, 'lesson'> & { lesson: LessonMeta };
export interface CaseCategoryInfo {
	id: CaseStudy['category'];
	title: string;
	summary: string;
}
export interface Manifest {
	subjects: SubjectMeta[];
	categories: CaseCategoryInfo[];
	/** Gallery order: by category, then list order. */
	cases: CaseMeta[];
}

/** Where a lesson sits in the course. */
export interface LessonRef {
	subject: SubjectMeta;
	/** For a hook, a one-lesson stand-in module whose id is the layer id. */
	module: ModuleMeta;
	lesson: LessonMeta;
	layer: LayerMeta;
	/** True for a layer's opening puzzle rather than a course-map lesson. */
	hook: boolean;
}

type Module = { default: unknown };

/** The case-study category that holds a course's big ideas ("Big ideas, simplified"). */
export const IDEAS = 'ideas';

/** What a course package hands to createCatalog (its generated manifest.ts). */
export interface CatalogSources {
	/** "math", "physics", "chemistry", "botany" or "zoology". */
	site: string;
	manifest: Manifest;
	/** Every lesson and case study: one loader per file. */
	loaders: Record<string, () => Promise<Module>>;
}

/** The modules of one layer, in course order. */
export const layerModules = (subject: SubjectMeta, layer: Level) =>
	subject.modules.filter((m) => m.layer === layer);

/** A hook is played like a lesson, inside a stand-in module named after its layer. */
function hookModule(subject: SubjectMeta, layer: LayerMeta): ModuleMeta {
	const first = layerModules(subject, layer.id)[0];
	return {
		id: layer.id,
		num: '',
		title: layer.title,
		color: first?.color ?? 'sand',
		layer: layer.id,
		lessons: [layer.hook]
	};
}

export function createCatalog({ site, manifest, loaders }: CatalogSources) {
	const subjects: readonly SubjectMeta[] = manifest.subjects;

	const hookModules = new Map<string, ModuleMeta>();
	const refs: LessonRef[] = subjects.flatMap((subject) =>
		subject.layers.flatMap((layer) => {
			const hm = hookModule(subject, layer);
			hookModules.set(`${subject.id}/${layer.id}`, hm);
			return [
				{ subject, module: hm, lesson: layer.hook, layer, hook: true },
				...layerModules(subject, layer.id).flatMap((module) =>
					module.lessons.map((lesson) => ({ subject, module, lesson, layer, hook: false }))
				)
			];
		})
	);
	const byLesson = new Map(refs.map((r) => [r.lesson.id, r]));

	/** Every lesson (hooks included) with its subject, module and layer, in course order. */
	const allLessons = (): readonly LessonRef[] => refs;
	const getSubject = (id: string) => subjects.find((s) => s.id === id);
	/** A lesson by its URL: /<site>/learn/<module>/<lesson>. */
	function findLesson(moduleId: string, lessonId: string) {
		const r = byLesson.get(lessonId);
		return r && r.module.id === moduleId ? r : undefined;
	}
	const getLessonRef = (lessonId: string) => byLesson.get(lessonId);
	/** The lesson after this one in course order (within the same subject), if any. */
	function nextLesson(lessonId: string): LessonRef | undefined {
		const i = refs.findIndex((r) => r.lesson.id === lessonId);
		const next = i >= 0 ? refs[i + 1] : undefined;
		return next && next.subject.id === refs[i]!.subject.id ? next : undefined;
	}
	/** The stand-in module a layer's hook is played in. */
	const hookModuleOf = (subjectId: string, layer: Level) =>
		hookModules.get(`${subjectId}/${layer}`);

	// ── Case studies and big ideas ──────────────────────────────────────────
	// Big ideas ("Big ideas, simplified") are case studies in the `ideas`
	// category, shown in their own section: the case-study gallery leaves
	// them out, and "next" never crosses from one section to the other.

	const caseCategories = (): readonly CaseCategoryInfo[] =>
		manifest.categories.filter((c) => c.id !== IDEAS);
	const allCases = (): readonly CaseMeta[] => manifest.cases.filter((c) => c.category !== IDEAS);
	const allIdeas = (): readonly CaseMeta[] => manifest.cases.filter((c) => c.category === IDEAS);
	/** A case study or a big idea, by id. */
	const getCase = (id: string) => manifest.cases.find((c) => c.lesson.id === id);
	const isIdea = (id: string) => getCase(id)?.category === IDEAS;
	const casesIn = (category: string) => manifest.cases.filter((c) => c.category === category);
	/** The next case study (or, for a big idea, the next big idea). */
	function nextCase(id: string) {
		const list = isIdea(id) ? allIdeas() : allCases();
		const i = list.findIndex((c) => c.lesson.id === id);
		return i >= 0 ? list[i + 1] : undefined;
	}
	/** The course lessons a case study uses, in course order. */
	const lessonsUsedBy = (c: Pick<CaseMeta, 'uses'>) =>
		refs.filter((r) => c.uses.includes(r.lesson.id));

	// ── Full content, on demand ─────────────────────────────────────────────

	function source(id: string): Promise<Module> {
		const load = loaders[id];
		if (load) return load();
		return Promise.reject(new Error(`No lesson or case study "${id}"`));
	}

	const lessons = new Map<string, Promise<Lesson>>();
	const cases = new Map<string, Promise<CaseStudy>>();

	/** Cache a load, but forget failures, so a lesson that failed (offline) loads on the next try. */
	function cached<T>(map: Map<string, Promise<T>>, id: string, make: () => Promise<T>) {
		let p = map.get(id);
		if (!p) {
			p = make();
			map.set(id, p);
			p.catch(() => map.delete(id));
		}
		return p;
	}

	/** A course lesson or hook, with its steps (fetched once, then cached). */
	const loadLesson = (id: string): Promise<Lesson> =>
		cached(lessons, id, () => source(id).then((m) => lessonSchema.parse(m.default)));

	/** A case study, with its lesson's steps (fetched once, then cached). */
	const loadCase = (id: string): Promise<CaseStudy> =>
		cached(cases, id, () => source(id).then((m) => caseStudySchema.parse(m.default)));

	return {
		site,
		subjects,
		allLessons,
		getSubject,
		findLesson,
		getLessonRef,
		nextLesson,
		hookModuleOf,
		caseCategories,
		allCases,
		allIdeas,
		getCase,
		isIdea,
		casesIn,
		nextCase,
		lessonsUsedBy,
		loadLesson,
		loadCase
	};
}

/** One course's light catalog, for the web app. */
export type Catalog = ReturnType<typeof createCatalog>;
