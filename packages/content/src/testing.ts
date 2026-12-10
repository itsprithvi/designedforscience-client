/*
 * @dfs/content/testing: the checks every course runs on itself (each course
 * package's src/course.test.ts calls these with its own catalog and paths).
 *
 * - courseTests: lessons only use entities some kit draws, stay on the
 *   800 × 450 stage, match the course map, open each layer with its hook.
 * - manifestTests: the generated manifest.ts matches the lessons
 *   (`pnpm --filter @dfs/course-<site> generate` rewrites it with UPDATE=1).
 * - i18nTests: en.ts matches the course; every translation has every title
 *   and keeps math, markup and placeholders.
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it, test } from 'vitest';
import { onStage, roughBox } from './bounds';
import type { Course } from './catalog';
import { localizer, walkLesson } from './i18n';
import { englishFile } from './i18n-file';
import { sourceStrings } from './i18n-source';
import { quizOf, resolveStep, sampleVars } from './live';
import { buildManifest, manifestFile } from './manifest-file';
import type { Manifest } from './meta';
import { registry } from './registry';

export function courseTests(course: Course, opts: { curriculumReadme: string }) {
	const { subjects, allLessons, allPlayable, allCases, caseLevel, findLesson, nextLesson } = course;

	describe(`${course.site} course content`, () => {
		it('has at least one subject, module and lesson', () => {
			expect(subjects.length).toBeGreaterThan(0);
			expect(allLessons().length).toBeGreaterThan(0);
		});

		it('only uses entity types that some kit renders, at every control value', () => {
			for (const { where: at, lesson } of allPlayable())
				lesson.steps.forEach((step, i) => {
					for (const vars of sampleVars(step)) {
						const { scene, metrics } = resolveStep(step, vars);
						const where = `${at}/${lesson.id} step ${i + 1} vars ${JSON.stringify(vars)}`;
						for (const [id, e] of Object.entries(scene.entities))
							expect(registry[e.type], `${where} entity "${id}" (${e.type})`).toBeDefined();
						const keys = new Set(lesson.metrics.map((m) => m.key));
						for (const k of Object.keys(metrics ?? {}))
							expect(keys.has(k), `${where} metric "${k}" not declared`).toBe(true);
					}
				});
		});

		it('keeps every entity on the 800 × 450 stage, at every control value', () => {
			const off: string[] = [];
			for (const { lesson } of allPlayable())
				lesson.steps.forEach((step, i) => {
					for (const vars of sampleVars(step))
						for (const [id, e] of Object.entries(resolveStep(step, vars).scene.entities)) {
							const box = roughBox(e);
							if (box && !onStage(box))
								off.push(
									`${lesson.id} step ${i + 1} "${id}" (${e.type}) box ${JSON.stringify(box)} vars ${JSON.stringify(vars)}`
								);
						}
				});
			expect(off, off.join('\n')).toEqual([]);
		});

		it('only requires lessons that exist in the course map, and matches it', () => {
			// Lessons are coded gradually, so a prerequisite may not be coded yet,
			// but it must be a real lesson in curriculum/<site>/README.md.
			const map = readFileSync(opts.curriculumReadme, 'utf8');
			const planned = new Map<string, string[]>();
			for (const m of map.matchAll(/^\| \d\d +\| `([^`]+)`[^|]*\|[^|]*\| ([^|]*)\|/gm))
				planned.set(
					m[1]!,
					m[2]!
						.split(',')
						.map((s) => s.trim())
						.filter((s) => s && s !== '—')
				);
			for (const { lesson, hook } of allLessons()) {
				if (hook) continue; // Layer hooks live in curriculum/<site>/hooks/, outside the map.
				expect(planned.has(lesson.id), `${lesson.id} is not in the course map`).toBe(true);
				expect([...lesson.requires].sort(), `${lesson.id} requires`).toEqual(
					[...(planned.get(lesson.id) ?? [])].sort()
				);
			}
		});

		it("opens every layer with its hook, before the layer's first module", () => {
			for (const subject of subjects)
				for (const layer of subject.layers) {
					const refs = allLessons().filter((r) => r.subject === subject && r.layer.id === layer.id);
					expect(refs[0]?.hook, `${subject.id}/${layer.id} starts with its hook`).toBe(true);
					expect(refs[0]?.lesson.id).toBe(`hook-${layer.id}`);
					expect(refs.filter((r) => r.hook)).toHaveLength(1);
					// While a layer has no coded modules yet, its hook leads on to the next layer.
					if (subject.modules.some((m) => m.layer === layer.id))
						expect(nextLesson(layer.hook.id)?.module.layer).toBe(layer.id);
				}
		});

		it('gives every case study the level of the hardest lesson it uses', () => {
			for (const c of allCases()) expect(c.lesson.level, `${c.lesson.id} level`).toBe(caseLevel(c));
		});

		it('resolves lessons only under their own subject and module', () => {
			const { subject, module, lesson } = allLessons()[0]!;
			expect(findLesson(subject.id, module.id, lesson.id)?.lesson).toBe(lesson);
			expect(findLesson(subject.id, 'nope', lesson.id)).toBeUndefined();
		});
	});
}

export function manifestTests(
	course: Course,
	opts: {
		/** The course's src folder. */
		src: string;
		loadManifest: () => Promise<{
			manifest: Manifest;
			loaders: Record<string, unknown>;
		}>;
	}
) {
	const { src } = opts;

	/** Lesson and case-study files: one default export each. */
	function lessonFiles(): string[] {
		const out: string[] = [];
		const walk = (dir: string) => {
			for (const e of readdirSync(dir, { withFileTypes: true })) {
				const p = join(dir, e.name);
				if (e.isDirectory()) walk(p);
				else if (/^(\d\d-.+|hook-.+)\.ts$/.test(e.name)) out.push(p);
			}
		};
		walk(join(src, 'subjects'));
		// Case studies, and big ideas (case studies in the "ideas" category, in their own folder).
		for (const dir of ['cases', 'ideas']) {
			if (!existsSync(join(src, dir))) continue;
			for (const f of readdirSync(join(src, dir)))
				if (f.endsWith('.ts') && f !== 'index.ts' && !f.startsWith('part-'))
					out.push(join(src, dir, f));
		}
		return out;
	}

	test(`${course.site}: manifest.ts matches the lessons`, async () => {
		const files: Record<string, string> = {};
		for (const file of lessonFiles()) {
			const { default: d } = (await import(file)) as {
				default: { id?: string; lesson?: { id: string } };
			};
			const id = d.lesson?.id ?? d.id;
			if (!id) throw new Error(`${file} has no default-exported lesson or case study`);
			files[id] = relative(src, file).replace(/\.ts$/, '');
		}
		expect(Object.keys(files).sort()).toEqual(
			course
				.allPlayable()
				.map((p) => p.lesson.id)
				.sort()
		);

		const text = manifestFile(course, buildManifest(course), files);
		const out = join(src, 'manifest.ts');
		if (process.env.UPDATE) writeFileSync(out, text);
		expect(readFileSync(out, 'utf8')).toBe(text);
	});

	test(`${course.site}: every lesson loads; open without sign-in = the 3 puzzles, the first lesson, every case study`, async () => {
		const { manifest, loaders } = await opts.loadManifest();
		expect(Object.keys(loaders).sort()).toEqual(
			course
				.allPlayable()
				.map((p) => p.lesson.id)
				.sort()
		);
		const s = manifest.subjects[0]!;
		const metas = [
			...s.layers.map((l) => l.hook),
			...s.modules.flatMap((m) => m.lessons),
			...manifest.cases.map((c) => c.lesson)
		];
		const expected = [
			...s.layers.map((l) => l.hook.id),
			s.modules[0]!.lessons[0]!.id,
			...manifest.cases.map((c) => c.lesson.id)
		].sort();
		expect(
			metas
				.filter((l) => l.open)
				.map((l) => l.id)
				.sort()
		).toEqual(expected);
	});
}

export async function i18nTests(
	course: Course,
	opts: {
		/** The course's src/i18n folder. */
		dir: string;
		load: (locale: string) => Promise<Record<string, string>>;
	}
) {
	const { dir, load } = opts;
	const { title: titles, text } = sourceStrings(course);
	const source = { ...titles, ...text };

	/** The parts a translation must keep exactly: $math$, HTML tags, {placeholders}. */
	const fixed = (s: string) =>
		[...s.matchAll(/(?<!\\)\$[^$]+(?<!\\)\$|<\/?[a-z][^>]*>|\{\w+\}/g)].map((m) => m[0]).sort();

	test(`${course.site}: en.ts matches the course`, async () => {
		if (process.env.UPDATE)
			writeFileSync(join(dir, 'en.ts'), englishFile(course.site, titles, text));
		expect(await load('en')).toEqual(source);
	});

	const locales = readdirSync(dir)
		.filter((f) => f.endsWith('.ts') && f !== 'en.ts')
		.map((f) => f.slice(0, -3));

	const loaded = new Map(await Promise.all(locales.map(async (l) => [l, await load(l)] as const)));

	describe.each(locales)(`${course.site}: %s.ts`, (locale) => {
		const strings = loaded.get(locale)!;

		test('has every title, and no unknown keys', () => {
			expect(Object.keys(titles).filter((k) => !(k in strings))).toEqual([]);
			expect(Object.keys(strings).filter((k) => !(k in source))).toEqual([]);
		});

		test('keeps math, markup and placeholders', () => {
			const bad = Object.entries(strings).filter(
				([key, v]) => key in source && fixed(v).join('\n') !== fixed(source[key]!).join('\n')
			);
			expect(bad.map(([key]) => key)).toEqual([]);
		});

		test('no empty strings', () => {
			expect(Object.entries(strings).filter(([, v]) => !v.trim())).toEqual([]);
		});
	});

	test(`${course.site}: localizer falls back to the source and keeps shape`, () => {
		const { lesson } = course.allPlayable()[0]!;
		const first = lesson.steps[0]!;
		const l = localizer({ [`lesson.${lesson.id}.title`]: 'X' }).lesson(lesson);
		expect(l.title).toBe('X');
		expect(l.summary).toBe(lesson.summary);
		expect(l.steps[0]!.title).toBe(first.title);
		expect(l.steps).toHaveLength(lesson.steps.length);
	});

	test(`${course.site}: walking a lesson without translating changes nothing`, () => {
		for (const { lesson } of course.allPlayable())
			expect(walkLesson(lesson, (_k, v) => v)).toEqual(lesson);
	});

	test(`${course.site}: explanations translate, and missing ones fall back`, () => {
		const { lesson } = course.allPlayable()[0]!;
		const t = localizer({ [`lesson.${lesson.id}.step.1.body.0`]: 'Y' });
		const l = t.lesson(lesson);
		expect(l.steps[0]!.body[0]).toBe('Y');
		expect(l.steps[1]!.body[0]).toBe(lesson.steps[1]!.body[0]);
		expect(t.hasText(lesson.id, 1)).toBe(true);
		expect(t.hasText(lesson.id, 2)).toBe(false);
	});
}

/**
 * Every course lesson (not a layer's opening puzzle) ends with a small quiz
 * of at least 3 questions, at least 2 of them its own: the questions taken
 * from its steps are answered in the lesson itself now, so alone they would
 * be too easy.
 */
export function quizTests(course: Course) {
	describe(`${course.site} quizzes`, () => {
		it('gives every lesson at least 3 quiz questions, 2 of them its own', () => {
			const short: string[] = [];
			for (const { lesson, hook } of course.allLessons()) {
				if (hook) continue;
				const total = quizOf(lesson).length;
				if (total < 3 || lesson.quiz.length < 2)
					short.push(`${lesson.id}: ${total} questions, ${lesson.quiz.length} its own`);
			}
			expect(short, short.join('\n')).toEqual([]);
		});
	});
}
