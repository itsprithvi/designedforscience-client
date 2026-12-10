#!/usr/bin/env node
/*
 * Translation workflow for one course's text (see packages/content/src/i18n.ts).
 * Works on what a language is missing, so it serves both a new language and
 * new or changed lessons. <site> is math, physics, chemistry, botany or zoology.
 *
 *   node scripts/i18n.mjs <site> status                    how much of each language is translated
 *   node scripts/i18n.mjs <site> split <locale> [--titles]  missing English strings → i18n-work/<locale>/source/part-NN.json
 *   node scripts/i18n.mjs <site> check <locale>             report untranslated or broken strings, no writes
 *   node scripts/i18n.mjs <site> merge <locale>             i18n-work/<locale>/part-NN.json → src/i18n/<locale>.ts
 *
 * (i18n-work/ and src/i18n/ are in packages/courses/<site>/.)
 *
 * `--titles` limits a split to titles, headings and labels (which every
 * language must have); without it, explanations are included too.
 * Part files map a number to a string: {"12": "Count the seconds"}. A
 * translator writes the same numbers with translated text into
 * i18n-work/<locale>/part-NN.json. Identical English strings are
 * translated once.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
// Node runs these .ts modules directly (type stripping, Node 22.6+).
import { localeFile } from '../packages/content/src/i18n-file.ts';

const SITES = ['math', 'physics', 'chemistry', 'botany', 'zoology'];
const site = process.argv[2];
if (!SITES.includes(site)) {
	console.error(`Usage: node scripts/i18n.mjs <${SITES.join('|')}> status|split|check|merge …`);
	process.exit(1);
}
process.argv.splice(2, 1); // the rest reads its arguments as before

const root = join(import.meta.dirname, '..');
const i18n = join(root, `packages/courses/${site}/src/i18n`);
const work = join(root, `packages/courses/${site}/i18n-work`);
const PART = 360;

const en = (await import(join(i18n, 'en.ts'))).default;
const titleKeys = new Set(
	readFileSync(join(i18n, 'en.ts'), 'utf8')
		.split('const text = {')[0]
		.match(/^\t"[^"]+"(?=:)/gm)
		.map((k) => JSON.parse(k.trim()))
);
const fixed = (s) =>
	[...s.matchAll(/(?<!\\)\$[^$]+(?<!\\)\$|<\/?[a-z][^>]*>|\{\w+\}/g)]
		.map((m) => m[0])
		.sort()
		.join('\n');

const locales = () =>
	readdirSync(i18n)
		.filter((f) => f.endsWith('.ts') && f !== 'en.ts')
		.map((f) => f.slice(0, -3));
const current = async (locale) =>
	existsSync(join(i18n, `${locale}.ts`)) ? (await import(join(i18n, `${locale}.ts`))).default : {};

const [cmd, locale, flag] = process.argv.slice(2);
const need = (l) => {
	if (!l) throw new Error(`usage: ${cmd} <locale>`);
	return l;
};

if (cmd === 'status') {
	const total = Object.keys(en).length;
	for (const l of locales()) {
		const have = await current(l);
		const titles = [...titleKeys].filter((k) => have[k]).length;
		const all = Object.keys(have).filter((k) => k in en).length;
		console.log(
			`${l.padEnd(3)} titles ${titles}/${titleKeys.size}  explanations ${all - titles}/${total - titleKeys.size}`
		);
	}
} else if (cmd === 'split') {
	const l = need(locale);
	const have = await current(l);
	const missing = Object.keys(en).filter(
		(k) => !have[k] && (flag !== '--titles' || titleKeys.has(k))
	);
	const unique = [...new Set(missing.map((k) => en[k]))];
	const dir = join(work, l, 'source');
	rmSync(dir, { recursive: true, force: true });
	mkdirSync(dir, { recursive: true });
	for (let p = 0; p * PART < unique.length; p++) {
		const part = Object.fromEntries(
			unique.slice(p * PART, (p + 1) * PART).map((s, i) => [String(p * PART + i + 1), s])
		);
		const name = `part-${String(p + 1).padStart(2, '0')}.json`;
		writeFileSync(join(dir, name), JSON.stringify(part, null, '\t') + '\n');
	}
	// Remember which keys this split covers, so merge fills exactly those.
	writeFileSync(join(work, l, 'keys.json'), JSON.stringify(missing) + '\n');
	console.log(
		`${l}: ${missing.length} keys, ${unique.length} unique strings in ${Math.ceil(unique.length / PART)} parts → ${dir}`
	);
} else if (cmd === 'merge' || cmd === 'check') {
	const l = need(locale);
	const dir = join(work, l);
	if (!existsSync(join(dir, 'keys.json'))) throw new Error(`run "split ${l}" first`);
	const keys = JSON.parse(readFileSync(join(dir, 'keys.json'), 'utf8'));
	const unique = [...new Set(keys.map((k) => en[k]))];
	const got = {};
	for (const f of readdirSync(dir).filter((f) => /^part-\d+\.json$/.test(f)))
		Object.assign(got, JSON.parse(readFileSync(join(dir, f), 'utf8')));
	const problems = [];
	unique.forEach((s, i) => {
		const t = got[String(i + 1)];
		if (typeof t !== 'string' || !t.trim()) problems.push(`#${i + 1} missing`);
		else if (fixed(t) !== fixed(s))
			problems.push(`#${i + 1} math/markup/placeholders differ from: ${s}`);
	});
	console.log(problems.length ? problems.join('\n') : `${l}: all ${unique.length} strings OK`);
	if (cmd === 'merge') {
		if (problems.length) process.exit(1);
		const byText = new Map(unique.map((s, i) => [s, got[String(i + 1)]]));
		const merged = { ...(await current(l)) };
		for (const k of keys) merged[k] = byText.get(en[k]);
		// Keep en.ts order; drop keys that no longer exist.
		const out = Object.fromEntries(
			Object.keys(en)
				.filter((k) => merged[k])
				.map((k) => [k, merged[k]])
		);
		writeFileSync(join(i18n, `${l}.ts`), localeFile(l, out));
		console.log(`wrote src/i18n/${l}.ts (${Object.keys(out).length} keys)`);
	}
} else {
	console.log(
		'usage: node scripts/i18n.mjs status | split <locale> [--titles] | check <locale> | merge <locale>'
	);
}
