/*
 * Writes a course's src/manifest.ts: the light catalog (meta.ts) and one
 * loader per lesson file. Generated from the full catalog by the course's
 * manifest test; run `pnpm --filter @dfs/course-<site> generate` after
 * adding, removing or renaming a lesson, or editing a title, summary,
 * length or level.
 */
import type { Course } from './catalog';
import type { Lesson } from './schema';
import type { LessonMeta, Manifest } from './meta';

export function buildManifest(course: Course): Manifest {
	const metaOf = (l: Lesson): LessonMeta => ({
		id: l.id,
		title: l.title,
		summary: l.summary,
		minutes: l.minutes,
		level: l.level,
		open: course.isOpen(l.id),
		version: l.version,
		requires: l.requires,
		stepCount: l.steps.length
	});
	return {
		subjects: course.subjects.map((s) => ({
			id: s.id,
			title: s.title,
			summary: s.summary,
			layers: s.layers.map((l) => ({
				id: l.id,
				title: l.title,
				summary: l.summary,
				hook: metaOf(l.hook)
			})),
			modules: s.modules.map((m) => ({
				id: m.id,
				num: m.num,
				title: m.title,
				color: m.color,
				layer: m.layer,
				lessons: m.lessons.map(metaOf)
			}))
		})),
		categories: course.caseCategories().map((c) => ({ ...c })),
		cases: course
			.allCases()
			.map((c) => ({ category: c.category, uses: c.uses, lesson: metaOf(c.lesson) }))
	};
}

/** `files`: lesson or case id → module path relative to src, without extension. */
export function manifestFile(course: Course, manifest: Manifest, files: Record<string, string>) {
	const sorted = Object.entries(files).sort(([a], [b]) => a.localeCompare(b));
	const loaders = sorted
		.map(([id, path]) => `\t${JSON.stringify(id)}: () => import(${JSON.stringify(`./${path}`)}),`)
		.join('\n');
	return `// Generated from the lessons by manifest.test.ts; do not edit by hand.
// Regenerate: pnpm --filter @dfs/course-${course.site} generate
import type { Manifest } from '@dfs/content';

export const manifest: Manifest = ${JSON.stringify(manifest, null, '\t')};

/** Every lesson and case study: one loader per file, each its own small download. */
export const loaders: Record<string, () => Promise<{ default: unknown }>> = {
${loaders}
};
`;
}
