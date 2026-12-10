import type { Scene } from '@dfs/engine';
import type { Lesson, Metrics, QuizQuestion, Step, Vars } from './schema';

/** Starting values for a step's controls. */
export function initialVars(step: Step): Vars {
	const vars: Vars = { revealed: false };
	const it = step.interact;
	if (it?.kind === 'slider') for (const c of it.controls) vars[c.key] = c.value;
	else if (it?.kind === 'toggle') vars[it.key] = it.value;
	else if (it?.kind === 'drag') {
		for (const h of it.handles) for (const a of [h.x, h.y]) if (a) vars[a.key] = a.value;
	} else if (it?.kind === 'tap') vars[it.key] = '';
	return vars;
}

/** What to show for a step given its control values. */
export function resolveStep(
	step: Step,
	vars: Vars
): { scene: Scene; metrics: Metrics | undefined } {
	const live = step.live?.(vars);
	return {
		scene: live?.scene ?? step.scene,
		metrics: live?.metrics ?? step.metrics
	};
}

/** Every combination of control values worth testing (defaults, extremes, each option, revealed). */
export function sampleVars(step: Step): Vars[] {
	const base = initialVars(step);
	const out: Vars[] = [base, { ...base, revealed: true }];
	const it = step.interact;
	if (it?.kind === 'slider')
		for (const c of it.controls)
			for (const v of c.snaps ?? [c.min, c.max]) out.push({ ...base, [c.key]: v });
	else if (it?.kind === 'toggle')
		for (const o of it.options) out.push({ ...base, [it.key]: o.value });
	else if (it?.kind === 'drag') {
		for (const h of it.handles)
			for (const a of [h.x, h.y])
				if (a) for (const v of [a.min, a.max]) out.push({ ...base, [a.key]: v });
	} else if (it?.kind === 'tap') {
		for (const t of it.targets.slice(0, 6)) out.push({ ...base, [it.key]: t });
		if (it.mode === 'many') out.push({ ...base, [it.key]: it.targets.join(',') });
		if (it.answer) out.push({ ...base, [it.key]: it.answer.join(','), revealed: true });
	}
	return out;
}

/** Clamp to [min, max] and snap to `step` (0 = no snapping), measured from min. */
export function snapValue(v: number, a: { min: number; max: number; step: number }): number {
	const c = Math.max(a.min, Math.min(a.max, v));
	if (!a.step) return c;
	const s = a.min + Math.round((c - a.min) / a.step) * a.step;
	return Math.round(Math.max(a.min, Math.min(a.max, s)) * 1e9) / 1e9;
}

/** Ids currently picked in a tap variable. */
export const tapped = (v: unknown): string[] => (typeof v === 'string' && v ? v.split(',') : []);

/** True for a step that asks the learner something: a prediction, a typed answer, or a tap with a right answer. */
export const asksQuestion = (step: Step) =>
	Boolean(
		step.predict ||
		step.interact?.kind === 'input' ||
		(step.interact?.kind === 'tap' && step.interact.answer?.length)
	);

/**
 * A step's values with its question already answered. Lessons play straight
 * through their questions, showing the answer (the questions are asked in
 * the quizzes instead); other steps are unchanged.
 */
export function answeredVars(step: Step, vars: Vars): Vars {
	if (!asksQuestion(step)) return vars;
	const it = step.interact;
	if (it?.kind === 'tap' && it.answer?.length)
		return {
			...vars,
			[it.key]: it.mode === 'many' ? it.answer.join(',') : it.answer[0]!,
			revealed: true
		};
	return { ...vars, revealed: true };
}

/**
 * A lesson's quiz: the questions its steps used to ask (each prediction and
 * typed answer, in order), then its own `quiz` questions.
 */
export function quizOf(lesson: Pick<Lesson, 'steps' | 'quiz'>): QuizQuestion[] {
	const fromSteps: QuizQuestion[] = lesson.steps.flatMap((s): QuizQuestion[] => {
		if (s.predict)
			return [
				{
					kind: 'choice',
					question: s.predict.question,
					choices: s.predict.choices.map((c) => ({ text: c.text, correct: c.correct })),
					explain: s.predict.explain ?? s.revealBody?.[0]
				}
			];
		if (s.interact?.kind === 'input')
			return [
				{
					kind: 'number',
					question: s.interact.prompt,
					answer: s.interact.answer,
					tolerance: s.interact.tolerance,
					explain: s.revealBody?.[0]
				}
			];
		return [];
	});
	return [...fromSteps, ...(lesson.quiz ?? [])];
}
