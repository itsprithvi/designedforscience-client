#!/usr/bin/env node
/*
 * Counts which visual entities and interactions the storyboards ask for,
 * and in which modules, so kits can be built in the order lessons need them.
 * Usage: node scripts/curriculum-inventory.mjs [--json]
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// The math course's storyboards (the inventory was written for math).
const root = join(import.meta.dirname, '..', 'curriculum', 'math');
const INTERACTIONS = ['predict', 'slider', 'drag', 'toggle', 'tap', 'input'];

const entities = new Map(); // name -> { lessons:Set, modules:Set, notes:[] }
const interactions = new Map(
	INTERACTIONS.map((k) => [k, { lessons: new Set(), modules: new Set() }])
);

for (const dir of readdirSync(root, { withFileTypes: true })) {
	if (!dir.isDirectory()) continue;
	const mod = dir.name.slice(0, 2);
	for (const f of readdirSync(join(root, dir.name)).filter((f) => f.endsWith('.md'))) {
		const text = readFileSync(join(root, dir.name, f), 'utf8');
		const lesson = `${dir.name}/${f.replace(/\.md$/, '')}`;

		const visuals = text.split('## Visuals needed')[1]?.split('\n## ')[0] ?? '';
		for (const line of visuals.split('\n')) {
			const m = line.match(/^\s*[-*]\s+`([A-Za-z][\w.]*)/);
			if (!m) continue;
			const name = m[1].split('.')[0];
			const e = entities.get(name) ?? { lessons: new Set(), modules: new Set(), notes: [] };
			e.lessons.add(lesson);
			e.modules.add(mod);
			const note = line.replace(/^\s*[-*]\s+`[^`]+`\s*[:—–-]?\s*/, '').trim();
			if (note) e.notes.push(note);
			entities.set(name, e);
		}

		const story = text.split('## Storyboard')[1]?.split('\n## Recap')[0] ?? '';
		for (const line of story.split('\n').filter((l) => l.startsWith('**Interaction')))
			for (const k of INTERACTIONS)
				if (new RegExp(`\\b${k}\\b`, 'i').test(line)) {
					interactions.get(k).lessons.add(lesson);
					interactions.get(k).modules.add(mod);
				}
	}
}

const rows = [...entities].sort((a, b) => b[1].lessons.size - a[1].lessons.size);
if (process.argv.includes('--json')) {
	console.log(
		JSON.stringify(
			{
				entities: rows.map(([n, e]) => ({
					name: n,
					lessons: e.lessons.size,
					modules: [...e.modules].sort(),
					firstNote: e.notes[0] ?? ''
				})),
				interactions: [...interactions].map(([n, i]) => ({
					name: n,
					lessons: i.lessons.size,
					modules: [...i.modules].sort()
				}))
			},
			null,
			1
		)
	);
} else {
	for (const [n, e] of rows)
		console.log(
			`${String(e.lessons.size).padStart(4)}  ${n.padEnd(20)} ${[...e.modules].sort().join(' ')}`
		);
	console.log('\ninteractions:');
	for (const [n, i] of interactions)
		console.log(
			`${String(i.lessons.size).padStart(4)}  ${n.padEnd(20)} ${[...i.modules].sort().join(' ')}`
		);
}
