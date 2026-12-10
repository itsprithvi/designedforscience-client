/*
 * The chemistry course checks itself: lessons, the generated manifest.ts and the
 * translations. After adding a lesson or editing a title, summary, length
 * or level, run `pnpm --filter @dfs/course-chemistry generate` (UPDATE=1).
 */
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { courseTests, i18nTests, manifestTests, quizTests } from '@dfs/content/testing';
import { course } from './full';

const src = fileURLToPath(new URL('.', import.meta.url));

courseTests(course, { curriculumReadme: join(src, '../../../../curriculum/chemistry/README.md') });
quizTests(course);
manifestTests(course, { src, loadManifest: () => import('./manifest') });
await i18nTests(course, {
	dir: join(src, 'i18n'),
	load: async (locale) =>
		((await import(`./i18n/${locale}.ts`)) as { default: Record<string, string> }).default
});
