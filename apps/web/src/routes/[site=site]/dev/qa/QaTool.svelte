<script lang="ts">
	/*
	 * Layout QA: draws every step of every lesson (at each sampled control
	 * value) off-screen and lists text labels that overlap each other or
	 * spill off the 800 × 450 stage. Not linked from the app.
	 */
	import { onMount } from 'svelte';
	import { Stage } from '@dfs/engine';
	import { page } from '$app/state';
	import { registry, resolveStep, sampleVars } from '@dfs/content/full';
	import { fullCourses } from '#lib/dev/full-courses.ts';
	import { routes } from '#lib/routes.ts';
	import type { SiteId } from '#lib/site.ts';

	// This course's lessons: /<site>/dev/qa.
	const site = page.params.site as SiteId;
	const { allPlayable } = fullCourses[site];

	interface Issue {
		where: string;
		/** Where to open it: a course lesson or a case study, and the step. */
		at: { path: string[]; step: number };
		kind: 'overlap' | 'off-stage' | 'overflow' | 'tick';
		detail: string;
	}

	let issues = $state<Issue[]>([]);

	const link = ({ path, step }: Issue['at']) =>
		path[0] === 'cases'
			? routes.caseStudy(site, path[1], step)
			: path[0] === 'ideas'
				? routes.idea(site, path[1], step)
				: routes.lesson(site, path[1], path[2], step);
	let checked = $state(0);
	let done = $state(false);

	type Rect = { x0: number; y0: number; x1: number; y1: number };

	/** Tick numbers: touching them is minor, so those land in their own list. */
	const AXIS = new Set(['axes', 'numberLine']);
	/** Shapes a label should not partly cover (not backgrounds like grids or bars). */
	const OBJECTS = new Set(['counter', 'dot', 'point', 'block', 'tile', 'box']);

	/** Rect of the visible content of a label, relative to the svg. */
	/** True when the element or an ancestor inside the stage is fully transparent (alpha: 0). */
	function invisible(el: Element, root: Element): boolean {
		for (let e: Element | null = el; e && e !== root; e = e.parentElement)
			if (Number(getComputedStyle(e).opacity) < 0.01) return true;
		return false;
	}

	function contentRect(el: Element, origin: DOMRect): Rect | null {
		let r: DOMRect;
		if (el.tagName === 'foreignObject') {
			const div = el.firstElementChild;
			if (!div) return null;
			const range = document.createRange();
			range.selectNodeContents(div);
			r = range.getBoundingClientRect();
		} else r = el.getBoundingClientRect();
		if (r.width === 0 || r.height === 0) return null;
		return {
			x0: r.left - origin.left,
			y0: r.top - origin.top,
			x1: r.right - origin.left,
			y1: r.bottom - origin.top
		};
	}

	const overlap = (a: Rect, b: Rect) =>
		Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) *
		Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
	const area = (a: Rect) => (a.x1 - a.x0) * (a.y1 - a.y0);
	/** a sits inside b (with 2 px tolerance). */
	const inside = (a: Rect, b: Rect) =>
		a.x0 >= b.x0 - 2 && a.y0 >= b.y0 - 2 && a.x1 <= b.x1 + 2 && a.y1 <= b.y1 + 2;

	onMount(() => {
		const host = document.createElement('div');
		host.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:450px;';
		document.body.append(host);
		const stage = new Stage(host, { registry, width: 800, height: 450, reducedMotion: true });
		const found: Issue[] = [];

		for (const { href, lesson } of allPlayable())
			lesson.steps.forEach((step, i) => {
				const at: Issue['at'] = { path: href, step: i + 1 };
				// A plain local set (not component state), so Svelte reactivity isn't needed.
				// eslint-disable-next-line svelte/prefer-svelte-reactivity
				const seen = new Set<string>();
				for (const vars of sampleVars(step)) {
					const { scene } = resolveStep(step, vars);
					stage.clear();
					void stage.show(scene, { animate: false });
					checked++;
					const origin = stage.root.getBoundingClientRect();
					const labels = [...stage.root.querySelectorAll('text, foreignObject')]
						.map((el) => ({
							id: el.closest('g[data-id]')?.getAttribute('data-id') ?? '?',
							type: el.closest('g[data-id]')?.getAttribute('data-type') ?? '',
							rect: contentRect(el, origin),
							text: el.textContent?.slice(0, 24) ?? '',
							el
						}))
						.filter(
							(l): l is { id: string; type: string; rect: Rect; text: string; el: Element } =>
								l.rect !== null && !invisible(l.el, stage.root)
						);
					const where = `${lesson.id} · step ${i + 1}${Object.keys(vars).length > 1 || vars.revealed ? ` · ${JSON.stringify(vars)}` : ''}`;
					const add = (kind: Issue['kind'], detail: string) => {
						if (seen.has(kind + detail)) return;
						seen.add(kind + detail);
						found.push({ where, at, kind, detail });
					};
					for (const l of labels)
						if (l.rect.x0 < -2 || l.rect.y0 < -2 || l.rect.x1 > 802 || l.rect.y1 > 452)
							add('off-stage', `"${l.text}" in ${l.id}`);
					// Labels whose content is wider than their own box (spills out of a card or cell).
					for (const fo of stage.root.querySelectorAll('foreignObject')) {
						const box = fo.getBoundingClientRect();
						const content = contentRect(fo, origin);
						if (content && content.x1 - content.x0 > box.width + 3)
							add(
								'overflow',
								`"${fo.textContent?.slice(0, 24) ?? ''}" in ${fo.closest('g[data-id]')?.getAttribute('data-id') ?? '?'}: ${Math.round(content.x1 - content.x0)} wide, box ${Math.round(box.width)}`
							);
					}
					for (let a = 0; a < labels.length; a++)
						for (let b = a + 1; b < labels.length; b++) {
							const A = labels[a];
							const B = labels[b];
							if (A.id === B.id) continue;
							const o = overlap(A.rect, B.rect);
							if (o > 30 && o > 0.15 * Math.min(area(A.rect), area(B.rect)))
								add(
									AXIS.has(A.type) || AXIS.has(B.type) ? 'tick' : 'overlap',
									`"${A.text}" (${A.id}) × "${B.text}" (${B.id})`
								);
						}
					// Text spilling outside its own card / table / chart frame.
					for (const g of stage.root.querySelectorAll('g[data-id]')) {
						const type = g.getAttribute('data-type') ?? '';
						if (!['panel', 'table'].includes(type)) continue;
						const frames = [...g.querySelectorAll('rect')].map((r) => r.getBoundingClientRect());
						const frame = frames.sort((a, b) => b.width * b.height - a.width * a.height)[0];
						if (!frame) continue;
						const fr = {
							x0: frame.left - origin.left,
							y0: frame.top - origin.top,
							x1: frame.right - origin.left,
							y1: frame.bottom - origin.top
						};
						for (const t of g.querySelectorAll('text, foreignObject')) {
							const c = contentRect(t, origin);
							if (c && !inside(c, fr))
								add(
									'overflow',
									`"${t.textContent?.slice(0, 24) ?? ''}" spills out of ${g.getAttribute('data-id') ?? '?'} (${type})`
								);
						}
					}
					// Labels sitting on small solid shapes (counters, dots, blocks) of another entity.
					const solids = [...stage.root.querySelectorAll('circle, rect')]
						.filter((el) => OBJECTS.has(el.closest('g[data-id]')?.getAttribute('data-type') ?? ''))
						.map((el) => {
							const r = el.getBoundingClientRect();
							return {
								id: el.closest('g[data-id]')?.getAttribute('data-id') ?? '?',
								rect: {
									x0: r.left - origin.left,
									y0: r.top - origin.top,
									x1: r.right - origin.left,
									y1: r.bottom - origin.top
								}
							};
						})
						.filter((s) => area(s.rect) > 0 && area(s.rect) < 2500);
					for (const l of labels)
						for (const s of solids) {
							if (l.id === s.id) continue;
							// A label fully inside a shape (a number in a cell or ring) or a shape
							// fully under a label is deliberate; only partial overlaps collide.
							if (inside(l.rect, s.rect) || inside(s.rect, l.rect)) continue;
							const o = overlap(l.rect, s.rect);
							if (o > 40 && o > 0.25 * Math.min(area(l.rect), area(s.rect)))
								add(
									AXIS.has(l.type) ? 'tick' : 'overlap',
									`"${l.text}" (${l.id}) covers a shape of ${s.id}`
								);
						}
				}
			});
		stage.destroy();
		host.remove();
		issues = found;
		done = true;
	});
</script>

<svelte:head>
	<title>Layout QA</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<h1>Layout QA</h1>
<p id="qa-status">
	{done ? `Checked ${checked} scenes: ${issues.length} issues.` : `Checking… ${checked} scenes`}
</p>
<p>
	{#each ['overlap', 'overflow', 'off-stage', 'tick'] as k (k)}
		<span class="count {k}">{k}: {issues.filter((i) => i.kind === k).length}</span>
	{/each}
</p>
<table>
	<tbody>
		{#each issues.filter((i) => i.kind !== 'tick') as issue, i (i)}
			<tr>
				<td><a href={link(issue.at)}>{issue.where}</a></td>
				<td class={issue.kind}>{issue.kind}</td>
				<td>{issue.detail}</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		border-collapse: collapse;
		font-size: 12px;
	}
	td {
		padding: 4px 8px;
		border-bottom: 1px solid var(--line);
		vertical-align: top;
	}
	.overlap {
		color: var(--tone-error);
	}
	.count {
		margin-inline-end: 12px;
	}
	.tick {
		color: var(--muted);
	}
	.off-stage,
	.overflow {
		color: var(--rust);
	}
</style>
