/*
 * Translations of course text. Every translatable string has a stable key,
 * e.g. `lesson.bmi.step.3.body.1`. Two groups:
 *
 * - **titles**: subject, layer, module, category, lesson and case titles
 *   and summaries; step headings and strip labels; goals; metric and
 *   control labels. Every translation must have all of them.
 * - **text**: the explanations: step paragraphs, revealed paragraphs,
 *   callouts, "what changed" lines, predict questions, choices and hints,
 *   answer hints. A translation may have some, all or none; anything
 *   missing shows in English (marked as English, so it reads left to right).
 *
 * The English stays where authors write it, in the lesson files; it is
 * collected into src/i18n/en.ts (i18n-source.ts). Scene labels (text drawn
 * in the pictures) are produced by lesson code and are not keyed yet.
 *
 * `walkLesson` visits every string of a lesson in one fixed order, so
 * collecting the English and applying a translation can never disagree
 * about keys.
 */
import type { Lesson, Step } from './schema';

export type ContentStrings = Record<string, string>;
export type StringGroup = 'title' | 'text';
/** Return the string to use (the same one, to collect; a translation, to apply). */
type Visit = (key: string, value: string, group: StringGroup) => string;

export const keys = {
	subject: (s: string, f: 'title' | 'summary') => `subject.${s}.${f}`,
	layer: (s: string, l: string, f: 'title' | 'summary') => `layer.${s}.${l}.${f}`,
	module: (s: string, m: string) => `module.${s}.${m}.title`,
	category: (c: string, f: 'title' | 'summary') => `category.${c}.${f}`,
	lesson: (l: string, f: string) => `lesson.${l}.${f}`,
	step: (l: string, n: number, f: string) => `lesson.${l}.step.${n}.${f}`
};

/** A copy of `step` with every translatable string passed through `visit`. */
export function walkStep(lessonId: string, n: number, s: Step, visit: Visit): Step {
	const v = (f: string, value: string, group: StringGroup = 'text') =>
		visit(keys.step(lessonId, n, f), value, group);
	const out: Step = {
		...s,
		title: v('title', s.title, 'title'),
		short: v('short', s.short, 'title'),
		body: s.body.map((p, i) => v(`body.${i}`, p))
	};
	if (s.revealBody) out.revealBody = s.revealBody.map((p, i) => v(`reveal.${i}`, p));
	if (s.callout) out.callout = { ...s.callout, text: v('callout', s.callout.text) };
	if (s.changes) out.changes = s.changes.map((c, i) => v(`changes.${i}`, c));
	if (s.predict) {
		const p = s.predict;
		out.predict = {
			...p,
			question: v('predict.question', p.question),
			choices: p.choices.map((c, i) => ({
				...c,
				text: v(`predict.choice.${i}`, c.text),
				...(c.hint !== undefined && { hint: v(`predict.hint.${i}`, c.hint) })
			})),
			...(p.explain !== undefined && { explain: v('predict.explain', p.explain) })
		};
	}
	const it = s.interact;
	if (it?.kind === 'slider')
		out.interact = {
			...it,
			controls: it.controls.map((c, i) => ({ ...c, label: v(`control.${i}`, c.label, 'title') }))
		};
	else if (it?.kind === 'toggle')
		out.interact = {
			...it,
			...(it.label !== undefined && { label: v('toggle', it.label, 'title') }),
			options: it.options.map((o) => ({ ...o, label: v(`option.${o.value}`, o.label, 'title') }))
		};
	else if (it?.kind === 'drag')
		out.interact = {
			...it,
			handles: it.handles.map((h, i) => ({ ...h, label: v(`handle.${i}`, h.label, 'title') }))
		};
	else if (it?.kind === 'tap')
		out.interact = {
			...it,
			label: v('tap', it.label, 'title'),
			hints: it.hints.map((h, i) => ({ ...h, text: v(`tap.hint.${i}`, h.text) })),
			...(it.otherHint !== undefined && { otherHint: v('tap.other', it.otherHint) })
		};
	else if (it?.kind === 'input')
		out.interact = {
			...it,
			prompt: v('input.prompt', it.prompt),
			hints: it.hints.map((h, i) => ({ ...h, text: v(`input.hint.${i}`, h.text) })),
			...(it.otherHint !== undefined && { otherHint: v('input.other', it.otherHint) })
		};
	return out;
}

/** Title and summary: all a menu or card needs. */
interface Titled {
	id: string;
	title: string;
	summary: string;
}

/** A copy of a lesson (full, or just its catalog entry) with its strings passed through `visit`. */
export function walkLesson<T extends Titled>(l: T, visit: Visit): T {
	const v = (f: string, value: string, group: StringGroup) =>
		visit(keys.lesson(l.id, f), value, group);
	const out = {
		...l,
		title: v('title', l.title, 'title'),
		summary: v('summary', l.summary, 'title')
	};
	if (!('steps' in l)) return out;
	const full = l as unknown as Lesson;
	return {
		...out,
		metrics: full.metrics.map((m) => ({ ...m, label: v(`metric.${m.key}`, m.label, 'title') })),
		goals: full.goals.map((g, i) => ({ ...g, text: v(`goal.${i}`, g.text, 'title') })),
		steps: full.steps.map((s, i) => walkStep(l.id, i + 1, s, visit)),
		// Quiz questions are explanations-like text: a translation may have any of them.
		quiz: (full.quiz ?? []).map((q, i) => {
			const t = (f: string, value: string) => v(`quiz.${i}.${f}`, value, 'text');
			const explain = q.explain !== undefined ? { explain: t('explain', q.explain) } : {};
			return q.kind === 'choice'
				? {
						...q,
						question: t('question', q.question),
						choices: q.choices.map((c, j) => ({ ...c, text: t(`choice.${j}`, c.text) })),
						...explain
					}
				: {
						...q,
						question: t('question', q.question),
						...(q.unit !== undefined && { unit: t('unit', q.unit) }),
						...explain
					};
		})
	};
}

// ── Translating catalog objects ─────────────────────────────────────────────

interface ModuleLike {
	id: string;
	num: string;
	title: string;
	lessons: Titled[];
}
interface LayerLike {
	id: string;
	title: string;
	summary: string;
	hook: Titled;
}
interface SubjectLike {
	id: string;
	title: string;
	summary: string;
	layers: LayerLike[];
	modules: ModuleLike[];
}
interface CategoryLike {
	id: string;
	title: string;
	summary: string;
}

export interface Localizer {
	subject<T extends SubjectLike>(s: T): T;
	layer<T extends LayerLike>(subjectId: string, l: T): T;
	module<T extends ModuleLike>(subjectId: string, m: T): T;
	category<T extends CategoryLike>(c: T): T;
	/** A full lesson (steps and all) or a catalog entry (title and summary). */
	lesson<T extends Titled>(l: T): T;
	/** A lesson's title alone (for "Next lesson" links). */
	lessonTitle(id: string, fallback: string): string;
	/** Whether step `n`'s explanation (its paragraphs) is translated. */
	hasText(lessonId: string, n: number): boolean;
}

/** Translated copies of catalog objects. Copies are cached, so identity is stable per object. */
export function localizer(strings: ContentStrings | undefined): Localizer {
	const t = (key: string, fallback: string) => strings?.[key] || fallback;
	const visit: Visit = (key, value) => t(key, value);
	const cache = new WeakMap<object, unknown>();
	const cached = <T extends object>(o: T, make: () => T): T => {
		if (!strings) return o;
		let out = cache.get(o) as T | undefined;
		if (!out) cache.set(o, (out = make()));
		return out;
	};

	const lesson = <T extends Titled>(l: T): T => cached(l, () => walkLesson(l, visit));
	const layer = <T extends LayerLike>(sid: string, l: T): T =>
		cached(l, () => ({
			...l,
			title: t(keys.layer(sid, l.id, 'title'), l.title),
			summary: t(keys.layer(sid, l.id, 'summary'), l.summary),
			hook: lesson(l.hook)
		}));
	// A hook's stand-in module has no number and is named after its layer.
	const module = <T extends ModuleLike>(sid: string, m: T): T =>
		cached(m, () => ({
			...m,
			title: t(m.num ? keys.module(sid, m.id) : keys.layer(sid, m.id, 'title'), m.title),
			lessons: m.lessons.map(lesson)
		}));

	return {
		subject: (s) =>
			cached(s, () => ({
				...s,
				title: t(keys.subject(s.id, 'title'), s.title),
				summary: t(keys.subject(s.id, 'summary'), s.summary),
				layers: s.layers.map((l) => layer(s.id, l)),
				modules: s.modules.map((m) => module(s.id, m))
			})),
		layer,
		module,
		category: (c) =>
			cached(c, () => ({
				...c,
				title: t(keys.category(c.id, 'title'), c.title),
				summary: t(keys.category(c.id, 'summary'), c.summary)
			})),
		lesson,
		lessonTitle: (id, fallback) => t(keys.lesson(id, 'title'), fallback),
		hasText: (id, n) => Boolean(strings?.[keys.step(id, n, 'body.0')])
	};
}
