/*
 * The courses' light catalogs (titles, summaries, lengths; lessons
 * load on demand), and the one for the page being shown.
 *
 * Course pages live under /<site>/ (routes/[site=site]/), so the current
 * course comes from the address. Components use `course()` (and `tr()`,
 * `progress`) without passing the site around; pages outside a course
 * (home, membership) use `courses[site]` directly.
 */
import { page } from '$app/state';
import { course as math } from '@dfs/course-math';
import { course as physics } from '@dfs/course-physics';
import { course as chemistry } from '@dfs/course-chemistry';
import { course as botany } from '@dfs/course-botany';
import { course as zoology } from '@dfs/course-zoology';
import type { Catalog } from '@dfs/content';
import { isSite, type SiteId } from '#lib/site.ts';

export const courses: Record<SiteId, Catalog> = { math, physics, chemistry, botany, zoology };

/** The course whose pages are showing, or undefined on shared pages (home, membership…). */
export function currentSite(): SiteId | undefined {
	const s = page.params.site;
	return isSite(s) ? s : undefined;
}

/** The current course's catalog. Only call on course pages. */
export function course(): Catalog {
	const s = currentSite();
	if (!s) throw new Error('course() called outside a course page');
	return courses[s];
}
