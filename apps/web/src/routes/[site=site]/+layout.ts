import { loadContentStrings } from '#lib/i18n/content.ts';
import type { LayoutLoad } from './$types';

// A course's titles in the learner's language (English needs nothing; the
// pre-built pages are English).
export const load: LayoutLoad = async ({ params }) => {
	if (typeof document !== 'undefined') await loadContentStrings(params.site);
	return { site: params.site };
};
