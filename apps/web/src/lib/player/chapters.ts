/* The translated name of each kind of step (shown on its badge). */
import type { Chapter } from '@dfs/content';
import { m } from '#lib/i18n/messages.ts';

const names: Record<Chapter, () => string> = {
	problem: m.chapter_problem,
	predict: m.chapter_predict,
	explore: m.chapter_explore,
	derive: m.chapter_derive,
	insight: m.chapter_insight,
	technique: m.chapter_technique,
	prove: m.chapter_prove,
	recap: m.chapter_recap
};

export const chapterName = (c: Chapter) => names[c]();
