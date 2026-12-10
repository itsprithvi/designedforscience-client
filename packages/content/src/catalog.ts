/*
 * The full catalog of one course (math, physics or chemistry): every lesson
 * with its steps, validated. For tests, generators and dev tools; the web
 * app uses the light catalog (meta.ts), built from the generated manifest.
 *
 * Each course package calls buildCourse() with its own subjects and case
 * studies (packages/courses/<site>/src/full.ts). Lesson ids are unique
 * within a course; different courses may reuse an id (e.g. hook-beginner).
 */
import {
	caseStudySchema,
	levels,
	subjectSchema,
	type CaseStudy,
	type CaseStudyInput,
	type CourseModule,
	type Layer,
	type Lesson,
	type Level,
	type Subject,
	type SubjectInput
} from './schema';

/** Where a lesson sits in the course. */
export interface LessonRef {
	subject: Subject;
	/** For a hook, a one-lesson stand-in module whose id is the layer id. */
	module: CourseModule;
	lesson: Lesson;
	layer: Layer;
	/** True for a layer's opening puzzle rather than a course-map lesson. */
	hook: boolean;
}

export interface CaseCategoryEntry {
	id: string;
	title: string;
	summary: string;
}

export interface CourseSources {
	/** The course's site id: "math", "physics" or "chemistry". */
	site: string;
	subjects: SubjectInput[];
	cases: CaseStudyInput[];
	/** Case-study gallery categories, in display order. */
	categories: CaseCategoryEntry[];
}

/** The modules of one layer, in course order. */
export const layerModules = (subject: Subject, layer: Level) =>
	subject.modules.filter((m) => m.layer === layer);

/**
 * A hook is played like any lesson, so it gets a stand-in module: its URL is
 * /<site>/learn/<layer id>/<hook id>. It takes the colour of the layer's
 * first module and has no number.
 */
function hookModule(subject: Subject, layer: Layer): CourseModule {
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

export function buildCourse(src: CourseSources) {
	/** Validated at import time: a broken lesson fails the build, not the learner. */
	const subjects: Subject[] = src.subjects.map((s) => {
		const r = subjectSchema.safeParse(s);
		if (!r.success) throw new Error(`Subject "${s.id}" is invalid:\n${r.error.message}`);
		return r.data;
	});

	const hookModules = new Map<string, CourseModule>();

	/** Every lesson in course order: each layer's hook, then that layer's modules. */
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

	// Lesson ids are unique within a course (progress and `requires` key on them); module ids per subject.
	const byLesson = new Map<string, LessonRef>();
	for (const ref of refs) {
		const clash = byLesson.get(ref.lesson.id);
		if (clash)
			throw new Error(
				`Lesson id "${ref.lesson.id}" is used in ${clash.subject.id}/${clash.module.id} and ${ref.subject.id}/${ref.module.id}`
			);
		byLesson.set(ref.lesson.id, ref);
	}
	for (const s of subjects) {
		// Hook URLs use the layer id in the module slot, so it must not clash with a module.
		const seen = new Set<string>(s.layers.map((l) => l.id));
		for (const m of s.modules) {
			if (seen.has(m.id))
				throw new Error(`Module id "${m.id}" is repeated (or is a layer id) in subject "${s.id}"`);
			seen.add(m.id);
		}
	}

	const allLessons = (): readonly LessonRef[] => refs;
	const getSubject = (id: string) => subjects.find((s) => s.id === id);
	/** Resolve a URL path; `undefined` if any part is unknown or mismatched. */
	function findLesson(subjectId: string, moduleId: string, lessonId: string) {
		const ref = byLesson.get(lessonId);
		return ref && ref.subject.id === subjectId && ref.module.id === moduleId ? ref : undefined;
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

	// ── Case studies ──────────────────────────────────────────────────────────

	const categoryIds = new Set(src.categories.map((c) => c.id));
	/** Validated like subjects; ids must not clash with course lessons (progress keys on them). */
	const caseStudies: CaseStudy[] = src.cases.map((c) => {
		const r = caseStudySchema.safeParse(c);
		if (!r.success) throw new Error(`Case study "${c.lesson.id}" is invalid:\n${r.error.message}`);
		const cs = r.data;
		if (!categoryIds.has(cs.category))
			throw new Error(`Case study "${cs.lesson.id}" has unknown category "${cs.category}"`);
		if (byLesson.has(cs.lesson.id))
			throw new Error(`Case study id "${cs.lesson.id}" is also a course lesson id`);
		if (cs.lesson.requires.length)
			throw new Error(`Case study "${cs.lesson.id}" lists "requires"; use "uses" instead`);
		for (const u of cs.uses)
			if (!byLesson.has(u))
				throw new Error(`Case study "${cs.lesson.id}" uses unknown lesson "${u}"`);
		return cs;
	});
	{
		const seen = new Set<string>();
		for (const c of caseStudies) {
			if (seen.has(c.lesson.id)) throw new Error(`Case study id "${c.lesson.id}" is repeated`);
			seen.add(c.lesson.id);
		}
	}

	/** Gallery order: by category, then the order in cases/index.ts. */
	const caseOrder = src.categories.flatMap((cat) =>
		caseStudies.filter((c) => c.category === cat.id)
	);

	const caseCategories = () => src.categories;
	const allCases = (): readonly CaseStudy[] => caseOrder;
	const getCase = (id: string) => caseOrder.find((c) => c.lesson.id === id);
	const casesIn = (category: string) => caseOrder.filter((c) => c.category === category);
	function nextCase(id: string) {
		const i = caseOrder.findIndex((c) => c.lesson.id === id);
		return i >= 0 ? caseOrder[i + 1] : undefined;
	}
	/** The course lessons a case study uses, in course order. */
	const lessonsUsedBy = (c: CaseStudy) => refs.filter((r) => c.uses.includes(r.lesson.id));
	/** The highest layer among the lessons a case uses: its level. */
	const caseLevel = (c: CaseStudy) =>
		levels[Math.max(...lessonsUsedBy(c).map((r) => levels.indexOf(r.layer.id)))]!;

	/**
	 * Everything is free. What is also open without signing in: each layer's
	 * puzzle, the course's first lesson, and every case study (the daily
	 * "Why?"). Any other lesson plays its first steps, then asks the learner
	 * to sign in so their progress is kept (apps/web gate.svelte.ts).
	 */
	const firstLesson = refs.find((r) => !r.hook);
	const openIds = new Set([
		...refs.filter((r) => r.hook || r === firstLesson).map((r) => r.lesson.id),
		...caseOrder.map((c) => c.lesson.id)
	]);
	const isOpen = (lessonId: string) => openIds.has(lessonId);

	/** Everything that can be played (course lessons, hooks, case studies), for tests and dev tools. */
	const allPlayable = () => [
		...refs.map((r) => ({
			lesson: r.lesson,
			where: `${r.subject.id}/${r.module.id}`,
			href: ['learn', r.module.id, r.lesson.id]
		})),
		...caseOrder.map((c) => ({
			lesson: c.lesson,
			where: `cases/${c.category}`,
			// Big ideas (category "ideas") have their own section and addresses.
			href: [c.category === 'ideas' ? 'ideas' : 'cases', c.lesson.id]
		}))
	];

	return {
		site: src.site,
		subjects,
		layerModules,
		allLessons,
		getSubject,
		findLesson,
		getLessonRef,
		nextLesson,
		hookModuleOf,
		caseStudies,
		caseCategories,
		allCases,
		getCase,
		casesIn,
		nextCase,
		lessonsUsedBy,
		caseLevel,
		isOpen,
		allPlayable
	};
}

/** One course's full catalog. */
export type Course = ReturnType<typeof buildCourse>;
