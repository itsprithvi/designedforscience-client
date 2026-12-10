#!/usr/bin/env node
/*
 * Checks every storyboard in curriculum/ against README.md (the map),
 * _TEMPLATE.md (the format) and STYLE.md (the lesson-shape rules).
 * Each course has its own storyboards: curriculum/<site>/ (math, physics,
 * chemistry).
 * Usage: node scripts/check-curriculum.mjs [math|physics|chemistry] [--quiet]
 * (no course: checks all three).
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const SITES = ['math', 'physics', 'chemistry'];
const site = process.argv.slice(2).find((a) => SITES.includes(a));
const quiet = process.argv.includes('--quiet');
if (!site) {
	// Check each course in turn; fail if any fails.
	let failed = false;
	for (const s of SITES) {
		const r = spawnSync(process.execPath, [import.meta.filename, s, ...process.argv.slice(2)], {
			stdio: 'inherit'
		});
		failed ||= r.status !== 0;
	}
	process.exit(failed ? 1 : 0);
}
const root = join(import.meta.dirname, '..', 'curriculum', site);
const CHAPTERS = new Set([
	'problem',
	'explore',
	'derive',
	'prove',
	'predict',
	'insight',
	'technique',
	'recap'
]);
const SECTIONS = [
	'Why this matters',
	'Goals',
	'Misconceptions this lesson fixes',
	'Metrics (HUD)',
	'Storyboard',
	'Recap',
	'Practice',
	'Visuals needed',
	'Next up'
];

// ── the map ────────────────────────────────────────────────────────────────
const readme = readFileSync(join(root, 'README.md'), 'utf8');
const map = new Map(); // id -> { module, num, requires }
let module = null;
for (const line of readme.split('\n')) {
	const h = line.match(/^## (\d\d) · .*\(`([^`]+)`\)/);
	if (h) module = h[2];
	const r = line.match(/^\| (\d\d) +\| `([^`]+)`[^|]*\|[^|]*\| ([^|]*)\|/);
	if (r && module)
		map.set(r[2], {
			module,
			num: r[1],
			requires: r[3]
				.split(',')
				.map((s) => s.trim())
				.filter((s) => s && s !== '—')
		});
}

// ── layers: which modules each layer holds (curriculum/hooks/README.md) ──
const hooksDir = join(root, 'hooks');
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const layerOf = new Map(); // module number ("04") -> layer
for (const line of readFileSync(join(hooksDir, 'README.md'), 'utf8').split('\n')) {
	const r = line.match(/^\| (beginner|intermediate|advanced) +\| ([\d, ]+?) \(/);
	if (r) for (const n of r[2].split(',')) layerOf.set(n.trim(), r[1]);
}

// ── each lesson file ───────────────────────────────────────────────────────
const problems = [];
const stats = { files: 0, steps: 0, missing: [] };
const warn = (file, msg) => problems.push(`${file}: ${msg}`);

for (const [id, info] of map) {
	const file = join(info.module, `${info.num}-${id}.md`);
	const path = join(root, file);
	if (!existsSync(path)) {
		stats.missing.push(file);
		continue;
	}
	stats.files++;
	const text = readFileSync(path, 'utf8');

	const fm = text.match(/^---\n([\s\S]*?)\n---/);
	if (!fm) {
		warn(file, 'no front matter');
		continue;
	}
	const field = (k) =>
		fm[1]
			.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]
			?.replace(/\s+#.*$/, '')
			.trim();
	if (field('id') !== id) warn(file, `front-matter id "${field('id')}" ≠ "${id}"`);
	if (field('module') !== info.module) warn(file, `module "${field('module')}" ≠ "${info.module}"`);
	for (const k of ['title', 'summary', 'level', 'minutes', 'requires', 'curricula'])
		if (!field(k)) warn(file, `front matter missing "${k}"`);
	const layer = layerOf.get(info.module.slice(0, 2));
	if (!layer) warn(file, `module ${info.module} is in no layer (curriculum/hooks/README.md)`);
	else if (field('level') !== layer)
		warn(file, `level "${field('level')}" ≠ its module's layer "${layer}"`);
	// Flow lists may be wrapped over several lines by Prettier.
	const reqBlock = fm[1].match(/^requires:\s*\[([^\]]*)\]/m)?.[1] ?? '';
	const req = reqBlock
		.split(',')
		.map((s) => s.trim())
		.filter(Boolean);
	for (const r of req) if (!map.has(r)) warn(file, `requires unknown lesson "${r}"`);
	const expected = new Set(info.requires);
	if (req.length !== expected.size || req.some((r) => !expected.has(r)))
		warn(file, `requires [${req}] ≠ map [${[...expected]}]`);

	for (const s of SECTIONS) if (!text.includes(`## ${s}`)) warn(file, `missing section "## ${s}"`);

	const steps = [...text.matchAll(/^### Step (\d+) · (.+?) · (\w+)\s*$/gm)];
	stats.steps += steps.length;
	if (steps.length < 6 || steps.length > 10) warn(file, `${steps.length} steps (want 6–10)`);
	steps.forEach((s, i) => {
		if (Number(s[1]) !== i + 1) warn(file, `step numbering: found ${s[1]} at position ${i + 1}`);
		if (s[2].length > 24)
			warn(file, `step ${s[1]} short label is ${s[2].length} chars (max 24): "${s[2]}"`);
		if (!CHAPTERS.has(s[3])) warn(file, `step ${s[1]} bad chapter "${s[3]}"`);
	});
	if (steps[0] && steps[0][3] !== 'problem') warn(file, 'step 1 is not "problem"');
	if (steps.at(-1) && steps.at(-1)[3] !== 'recap') warn(file, 'last step is not "recap"');
	if (!/predict/i.test(text.split('## Storyboard')[1] ?? ''))
		warn(file, 'no predict step/interaction');
	if (!/\*\*Callout \(warn\)/.test(text)) warn(file, 'no warn callout (misconception)');
	if (!steps.some((s) => s[3] === 'derive' || s[3] === 'prove')) warn(file, 'no derive/prove step');

	const practice = text.split('## Practice')[1]?.split('\n## ')[0] ?? '';
	const qs = practice.match(/^\d+\. /gm)?.length ?? 0;
	if (qs < 5) warn(file, `${qs} practice questions (want 5)`);
	if ((practice.match(/\*\*Answer/g)?.length ?? 0) < qs)
		warn(file, 'a practice question has no **Answer');

	for (const bad of ['obviously', 'simply', 'clearly', 'trivial'])
		if (new RegExp(`\\b${bad}\\b`, 'i').test(text)) warn(file, `uses banned word "${bad}"`);
}

// ── layer hooks (lighter shape: see curriculum/hooks/README.md) ───────────
const hookFiles = readdirSync(hooksDir).filter((f) => f.endsWith('.md') && f !== 'README.md');
for (const level of LEVELS)
	if (!hookFiles.includes(`hook-${level}.md`)) stats.missing.push(`hooks/hook-${level}.md`);
for (const f of hookFiles) {
	const file = join('hooks', f);
	const text = readFileSync(join(hooksDir, f), 'utf8');
	const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
	const field = (k) => fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.trim();
	const level = f.replace(/^hook-|\.md$/g, '');
	if (!LEVELS.includes(level)) warn(file, 'hook files are hook-<layer>.md');
	if (field('id') !== `hook-${level}`) warn(file, `id "${field('id')}" ≠ "hook-${level}"`);
	if (field('level') !== level) warn(file, `level "${field('level')}" ≠ "${level}"`);
	if (field('module') !== 'hooks') warn(file, 'module must be "hooks"');
	if (field('requires') !== '[]') warn(file, 'a hook has no prerequisites (requires: [])');
	const steps = [...text.matchAll(/^### Step (\d+) · (.+?) · (\w+)\s*$/gm)];
	stats.steps += steps.length;
	if (steps.length < 4 || steps.length > 6) warn(file, `${steps.length} steps (want 4–6)`);
	steps.forEach((s, i) => {
		if (Number(s[1]) !== i + 1) warn(file, `step numbering: found ${s[1]} at position ${i + 1}`);
		if (s[2].length > 24) warn(file, `step ${s[1]} short label over 24 chars`);
		if (!CHAPTERS.has(s[3])) warn(file, `step ${s[1]} bad chapter "${s[3]}"`);
	});
	if (steps[0]?.[3] !== 'problem') warn(file, 'step 1 is not "problem"');
	if (steps.at(-1)?.[3] !== 'recap') warn(file, 'last step is not "recap"');
	for (const ch of ['predict', 'explore'])
		if (!steps.some((s) => s[3] === ch)) warn(file, `no ${ch} step`);
	if (!/\*\*Callout \(warn\)/.test(text)) warn(file, 'no warn callout (the trap)');
	for (const bad of ['obviously', 'simply', 'clearly', 'trivial'])
		if (new RegExp(`\\b${bad}\\b`, 'i').test(text)) warn(file, `uses banned word "${bad}"`);
}

// ── case studies (see curriculum/cases/README.md) ──────────────────────────
const casesDir = join(root, 'cases');
/** Each course's case-study categories (as in its packages/courses/<site>/src/cases/index.ts). */
const CATEGORIES = {
	math: ['sport', 'space', 'money', 'tech', 'health', 'world'],
	physics: ['transport', 'home', 'space', 'nature', 'energy', 'tech'],
	chemistry: ['kitchen', 'home', 'body', 'planet', 'industry', 'tech']
}[site];
const caseFiles = existsSync(casesDir)
	? readdirSync(casesDir).filter((f) => f.endsWith('.md') && f !== 'README.md')
	: [];
for (const f of caseFiles) {
	const file = join('cases', f);
	const text = readFileSync(join(casesDir, f), 'utf8');
	const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
	const field = (k) => fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.trim();
	const list = (k) =>
		(fm.match(new RegExp(`^${k}:\\s*\\[([^\\]]*)\\]`, 'm'))?.[1] ?? '')
			.split(',')
			.map((x) => x.trim())
			.filter(Boolean);
	if (field('id') !== f.replace(/\.md$/, '')) warn(file, `id "${field('id')}" ≠ file name`);
	if (field('module') !== 'cases') warn(file, 'module must be "cases"');
	if (!CATEGORIES.includes(field('category'))) warn(file, `bad category "${field('category')}"`);
	if (list('requires').length) warn(file, 'a case study has no prerequisites (requires: [])');
	const uses = list('uses');
	if (!uses.length) warn(file, 'no "uses" lessons');
	for (const u of uses) if (!map.has(u)) warn(file, `uses unknown lesson "${u}"`);
	const top = Math.max(
		...uses
			.filter((u) => map.has(u))
			.map((u) => LEVELS.indexOf(layerOf.get(map.get(u).module.slice(0, 2))))
	);
	if (uses.length && field('level') !== LEVELS[top])
		warn(file, `level "${field('level')}" ≠ highest layer of its uses "${LEVELS[top]}"`);
	for (const k of ['title', 'summary', 'minutes'])
		if (!field(k)) warn(file, `front matter missing "${k}"`);
	const steps = [...text.matchAll(/^### Step (\d+) · (.+?) · (\w+)\s*$/gm)];
	stats.steps += steps.length;
	if (steps.length < 5 || steps.length > 8) warn(file, `${steps.length} steps (want 5–8)`);
	steps.forEach((s, i) => {
		if (Number(s[1]) !== i + 1) warn(file, `step numbering: found ${s[1]} at position ${i + 1}`);
		if (s[2].length > 24) warn(file, `step ${s[1]} short label over 24 chars`);
		if (!CHAPTERS.has(s[3])) warn(file, `step ${s[1]} bad chapter "${s[3]}"`);
	});
	if (steps[0]?.[3] !== 'problem') warn(file, 'step 1 is not "problem"');
	if (steps.at(-1)?.[3] !== 'recap') warn(file, 'last step is not "recap"');
	for (const ch of ['predict', 'explore', 'derive'])
		if (!steps.some((s) => s[3] === ch)) warn(file, `no ${ch} step`);
	if (!/\*\*Callout \(warn\)/.test(text)) warn(file, 'no warn callout (the trap)');
	for (const bad of ['obviously', 'simply', 'clearly', 'trivial'])
		if (new RegExp(`\\b${bad}\\b`, 'i').test(text)) warn(file, `uses banned word "${bad}"`);
}

const extra = readdirSync(root, { withFileTypes: true })
	.filter((d) => d.isDirectory() && d.name !== 'hooks' && d.name !== 'cases')
	.flatMap((d) => readdirSync(join(root, d.name)).map((f) => join(d.name, f)))
	.filter(
		(f) =>
			f.endsWith('.md') && ![...map].some(([id, i]) => f === join(i.module, `${i.num}-${id}.md`))
	);

if (!quiet) for (const p of problems) console.log('✗', p);
for (const f of extra) console.log('? not in map:', f);
console.log(
	`\n${site}: ${stats.files}/${map.size} lessons written, ${hookFiles.length} hooks, ${caseFiles.length} case studies, ${stats.steps} steps, ${problems.length} problems, ${stats.missing.length} missing, ${extra.length} unexpected files`
);
process.exitCode = problems.length || stats.missing.length || extra.length ? 1 : 0;
