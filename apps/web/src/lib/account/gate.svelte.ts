/*
 * Everything on the site is free. What needs signing in is following a
 * course, so the learner's place and progress are kept on their account:
 *
 * - open to everyone: the layer puzzles, each course's first lesson and
 *   every case study (the daily "Why?") — `open` in the catalog;
 * - any other lesson: its first FREE_STEPS steps, then sign in to go on;
 * - quizzes (lesson and module): sign in.
 *
 * If the sign-in server can't be reached, nobody is locked out: learning
 * goes on and progress stays in this browser until it can sync.
 */
import { session } from './session.svelte.ts';

/** Steps of a lesson anyone can play before being asked to sign in. */
export const FREE_STEPS = 2;

export type Gate = 'open' | 'checking' | 'sign-in';

/** May this learner go on? `open`: the lesson or case is open to everyone. */
export function gate(open: boolean): Gate {
	if (open || session.user) return 'open';
	if (!session.ready) return 'checking';
	if (!session.available) return 'open';
	return 'sign-in';
}

/** The gate for one step of a lesson: steps up to FREE_STEPS are always open. */
export const stepGate = (open: boolean, step: number): Gate =>
	step <= FREE_STEPS ? 'open' : gate(open);
