<script lang="ts">
	/*
	 * A case study in the gallery: a still of its opening scene, title,
	 * summary and level. The card text comes from the light catalog; the
	 * picture needs the case's full content, fetched when the card mounts.
	 */
	import { onMount } from 'svelte';
	import type { Scene } from '@dfs/engine';
	import { richText, plainText } from '@dfs/kit-math-2d';
	import { initialVars, resolveStep, type CaseMeta } from '@dfs/content';
	import { course, currentSite } from '#lib/courses.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { routes } from '#lib/routes.ts';
	import { tr } from '#lib/i18n/content.ts';
	import SceneStage from '#lib/player/SceneStage.svelte';

	let { caseStudy }: { caseStudy: CaseMeta } = $props();

	const lesson = $derived(tr().lesson(caseStudy.lesson));
	const href = $derived(routes.story(currentSite()!, caseStudy));
	const level = $derived(
		{
			beginner: m.level_beginner(),
			intermediate: m.level_intermediate(),
			advanced: m.level_advanced()
		}[lesson.level]
	);

	let scene = $state<Scene>();
	onMount(() => {
		void course()
			.loadCase(caseStudy.lesson.id)
			.then(({ lesson: full }) => {
				const first = full.steps[0];
				if (first) scene = resolveStep(first, initialVars(first)).scene;
			});
	});
</script>

<a class="case" {href}>
	<div class="thumb" aria-hidden="true">
		{#if scene}
			<SceneStage {scene} label={plainText(lesson.title)} animate={false} />
		{/if}
	</div>
	<div class="body">
		<div class="title">
			{#if progress.isDone(lesson.id)}<span class="tick" aria-label={m.done()}>✓</span>{/if}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html richText(lesson.title)}
		</div>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p>{@html richText(lesson.summary)}</p>
		<div class="chips">
			<span class="chip">⏱ {m.minutes({ count: lesson.minutes })}</span>
			<span class="chip chip--level">{level}</span>
		</div>
		<span class="btn btn--primary">
			{m.case_explore()} <span class="arrow" aria-hidden="true">→</span>
		</span>
	</div>
</a>

<style>
	.case {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: var(--card);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--pop-shadow);
		text-decoration: none;
		transition: transform 0.15s ease;
	}
	.case:hover {
		transform: translateY(-2px);
	}
	.thumb {
		aspect-ratio: 16 / 9;
		background:
			radial-gradient(circle, var(--line-soft) 1px, transparent 1.2px) 0 0 / 14px 14px,
			var(--paper-2);
		border-bottom: 1px solid var(--edge);
		pointer-events: none;
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: 8px;
		flex: 1;
		padding: 14px 16px 16px;
	}
	.title {
		font-size: 17px;
		font-weight: 700;
	}
	p {
		flex: 1;
		margin: 0;
		color: var(--muted);
	}
	.tick {
		color: var(--tone-result);
		margin-inline-end: 4px;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chip {
		padding: 2px 9px;
		border: 1.3px solid var(--line-strong);
		border-radius: 999px;
		font-size: 12px;
	}
	.chip--level {
		background: var(--brand-soft);
	}
	.btn {
		align-self: flex-start;
	}
	@media (prefers-reduced-motion: reduce) {
		.case {
			transition: none;
		}
		.case:hover {
			transform: none;
		}
	}
</style>
