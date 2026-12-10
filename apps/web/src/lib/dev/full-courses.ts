/*
 * DEVELOPMENT ONLY: every course with every lesson loaded and validated, for
 * the dev tools (layout QA, contact sheet). Imported only by pages behind
 * `import.meta.env.DEV`, so it never reaches the production build.
 */
import { course as math } from '@dfs/course-math/full';
import { course as physics } from '@dfs/course-physics/full';
import { course as chemistry } from '@dfs/course-chemistry/full';
import { course as botany } from '@dfs/course-botany/full';
import { course as zoology } from '@dfs/course-zoology/full';
import type { Course } from '@dfs/content/full';
import type { SiteId } from '#lib/site.ts';

export const fullCourses: Record<SiteId, Course> = { math, physics, chemistry, botany, zoology };
