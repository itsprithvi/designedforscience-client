/*
 * The English source of every translatable string of one course, collected
 * from its full catalog with the same walkers that apply translations
 * (i18n.ts). Saved as the course's src/i18n/en.ts by its i18n test.
 */
import type { Course } from './catalog';
import { keys, walkLesson, type ContentStrings, type StringGroup } from './i18n';

export function sourceStrings(course: Course): Record<StringGroup, ContentStrings> {
	const out: Record<StringGroup, [string, string][]> = { title: [], text: [] };
	const add = (key: string, value: string, group: StringGroup = 'title') => {
		if (value.trim()) out[group].push([key, value]);
		return value;
	};
	for (const s of course.subjects) {
		add(keys.subject(s.id, 'title'), s.title);
		add(keys.subject(s.id, 'summary'), s.summary);
		for (const l of s.layers) {
			add(keys.layer(s.id, l.id, 'title'), l.title);
			add(keys.layer(s.id, l.id, 'summary'), l.summary);
		}
		for (const m of s.modules) add(keys.module(s.id, m.id), m.title);
	}
	for (const c of course.caseCategories()) {
		add(keys.category(c.id, 'title'), c.title);
		add(keys.category(c.id, 'summary'), c.summary);
	}
	for (const { lesson } of course.allPlayable()) walkLesson(lesson, add);
	return { title: Object.fromEntries(out.title), text: Object.fromEntries(out.text) };
}
