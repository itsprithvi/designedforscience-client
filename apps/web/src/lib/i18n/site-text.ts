/*
 * The interface text that differs by course: its name ("Designed for
 * Math"), tagline, case-studies heading and "… used here" label. Read in the
 * current language, like every m.*() message.
 */
import { m } from '#lib/i18n/messages.ts';
import type { SiteId } from '#lib/site.ts';

const TEXT = {
	math: {
		brand: m.brand_math,
		subject: m.subject_math,
		tagline: m.tagline_math,
		casesTitle: m.cases_title_math,
		casesTagline: m.cases_tagline_math,
		usedHere: m.maths_used
	},
	physics: {
		brand: m.brand_physics,
		subject: m.subject_physics,
		tagline: m.tagline_physics,
		casesTitle: m.cases_title_physics,
		casesTagline: m.cases_tagline_physics,
		usedHere: m.physics_used
	},
	chemistry: {
		brand: m.brand_chemistry,
		subject: m.subject_chemistry,
		tagline: m.tagline_chemistry,
		casesTitle: m.cases_title_chemistry,
		casesTagline: m.cases_tagline_chemistry,
		usedHere: m.chemistry_used
	},
	botany: {
		brand: m.brand_botany,
		subject: m.subject_botany,
		tagline: m.tagline_botany,
		casesTitle: m.cases_title_botany,
		casesTagline: m.cases_tagline_botany,
		usedHere: m.botany_used
	},
	zoology: {
		brand: m.brand_zoology,
		subject: m.subject_zoology,
		tagline: m.tagline_zoology,
		casesTitle: m.cases_title_zoology,
		casesTagline: m.cases_tagline_zoology,
		usedHere: m.zoology_used
	}
} satisfies Record<SiteId, Record<string, () => string>>;

/** A course's own text, e.g. `siteText('math').brand()`. */
export const siteText = (site: SiteId) => TEXT[site];
