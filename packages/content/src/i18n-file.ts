/*
 * Writes a course-text translation file, packages/courses/<site>/src/i18n/<locale>.ts. Used by the
 * i18n test (to regenerate en.ts) and by scripts/i18n.mjs (to merge a
 * translation). en.ts exports the key types: every other locale must have
 * every TitleKey and may have any TextKey, so a missing title or a
 * misspelled key is a type error.
 */
const entries = (strings: Record<string, string>) =>
	Object.entries(strings)
		.map(([k, v]) => `\t${JSON.stringify(k)}: ${JSON.stringify(v)},`)
		.join('\n');

export function englishFile(
	site: string,
	titles: Record<string, string>,
	text: Record<string, string>
) {
	return `// Generated from the lessons; do not edit by hand.
// Regenerate after editing lessons: pnpm --filter @dfs/course-${site} generate
// Workflow: curriculum/CODING.md, "Languages".

/** Titles, summaries, step headings and labels: every translation has all of these. */
const titles = {
${entries(titles)}
};

/** Explanations: a translation may have any of these; the rest show in English. */
const text = {
${entries(text)}
};

export type TitleKey = keyof typeof titles;
export type TextKey = keyof typeof text;
export type ContentKey = TitleKey | TextKey;
export default { ...titles, ...text } as Record<ContentKey, string>;
`;
}

export function localeFile(locale: string, strings: Record<string, string>) {
	return `// Course text in "${locale}". Keys: en.ts. Workflow: curriculum/CODING.md, "Languages".
import type { TextKey, TitleKey } from './en';

const strings: Record<TitleKey, string> & Partial<Record<TextKey, string>> = {
${entries(strings)}
};

export default strings;
`;
}
