<script lang="ts">
	/*
	 * Contact sheet: every step of one lesson (and each sampled control value)
	 * as thumbnails, for reviewing a lesson at a glance. /<site>/dev/sheet?lesson=<id>
	 * Not linked from the app.
	 */
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolveStep, sampleVars } from '@dfs/content/full';
	import { fullCourses } from '#lib/dev/full-courses.ts';
	import type { SiteId } from '#lib/site.ts';
	import { plainText } from '@dfs/kit-math-2d';
	import SceneStage from '#lib/player/SceneStage.svelte';

	const lessons = fullCourses[page.params.site as SiteId].allPlayable();
	let ref = $state<(typeof lessons)[number] | undefined>();

	onMount(() => {
		const id = new URLSearchParams(location.search).get('lesson');
		ref = lessons.find((l) => l.lesson.id === id) ?? lessons[0];
	});

	const frames = $derived(
		ref
			? ref.lesson.steps.flatMap((step, i) => {
					const vs = sampleVars(step);
					const unique = vs.filter(
						(v, k) =>
							(k === 0 || step.interact || (step.predict && v.revealed)) &&
							vs.findIndex((w) => JSON.stringify(w) === JSON.stringify(v)) === k
					);
					return unique.map((vars) => ({
						key: `${i}-${JSON.stringify(vars)}`,
						title: `${i + 1}. ${plainText(step.title)}`,
						note: Object.entries(vars)
							.filter(([k, v]) => k !== 'revealed' || v)
							.map(([k, v]) => `${k}=${String(v)}`)
							.join(' '),
						scene: resolveStep(step, vars).scene
					}));
				})
			: []
	);
</script>

<svelte:head>
	<title>Contact sheet</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<label class="pick">
	Lesson
	<select
		value={ref?.lesson.id}
		onchange={(e) => {
			ref = lessons.find((l) => l.lesson.id === e.currentTarget.value);
			history.replaceState(null, '', `?lesson=${e.currentTarget.value}`);
		}}
	>
		{#each lessons as l (l.lesson.id)}
			<option value={l.lesson.id}>{l.where} · {plainText(l.lesson.title)}</option>
		{/each}
	</select>
</label>

<div class="sheet">
	{#each frames as f (f.key)}
		<figure>
			<div class="stage"><SceneStage scene={f.scene} label={f.title} animate={false} /></div>
			<figcaption>{f.title} <span>{f.note}</span></figcaption>
		</figure>
	{/each}
</div>

<style>
	.pick {
		display: flex;
		gap: 8px;
		align-items: center;
		margin-bottom: 12px;
	}
	.sheet {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 10px;
	}
	figure {
		margin: 0;
		padding: 6px;
		background: var(--sheet);
		border: 1px solid var(--line);
		border-radius: 8px;
	}
	.stage {
		background: var(--paper-2);
		border-radius: 6px;
	}
	figcaption {
		font-size: 11px;
		margin-top: 4px;
	}
	figcaption span {
		color: var(--muted);
	}
</style>
