/*
 * Where the player is playing from: a course lesson (subject → module) or a
 * case study. Everything route- or menu-specific in the player goes through
 * here, so the player itself stays the same for both.
 */
import type { CaseMeta, ModuleMeta, SubjectMeta } from '@dfs/content';
import { routes } from '#lib/routes.ts';

export type Place =
	/** A course's one subject has the course's id ("math"…), which is also its site. */
	| { kind: 'course'; subject: SubjectMeta; module: ModuleMeta }
	| { kind: 'case'; site: string; caseStudy: CaseMeta };

/** What the last step's "Next" button leads to. */
export type NextUp =
	| { kind: 'course'; site: string; module: string; lesson: string; title: string }
	| { kind: 'case'; site: string; id: string; title: string; idea?: boolean }
	/** The lesson's own quiz (after its last step). */
	| { kind: 'quiz'; site: string; module: string; lesson: string; title: string }
	/** The module's big quiz (after its last lesson's quiz). */
	| { kind: 'module-quiz'; site: string; module: string; title: string };

export const stepHref = (place: Place, lessonId: string, step = 1) =>
	place.kind === 'course'
		? routes.lesson(place.subject.id, place.module.id, lessonId, step)
		: routes.story(place.site, place.caseStudy, step);

export const nextHref = (n: NextUp) =>
	n.kind === 'course'
		? routes.lesson(n.site, n.module, n.lesson)
		: n.kind === 'case'
			? n.idea
				? routes.idea(n.site, n.id)
				: routes.caseStudy(n.site, n.id)
			: n.kind === 'quiz'
				? routes.quiz(n.site, n.module, n.lesson)
				: routes.moduleQuiz(n.site, n.module);
