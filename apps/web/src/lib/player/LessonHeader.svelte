<script lang="ts">
	import { richText } from '@dfs/kit-math-2d';
	import type { Lesson } from '@dfs/content';
	import { course } from '#lib/courses.ts';
	import type { Place } from './place.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { tr } from '#lib/i18n/content.ts';
	import { routes } from '#lib/routes.ts';
	import { onMount } from 'svelte';

	let {
		place,
		lesson,
		stepCount
	}: {
		place: Place;
		/** Only catalog fields, so a locked lesson's header can show too. */
		lesson: Pick<Lesson, 'title' | 'summary' | 'minutes' | 'level'>;
		stepCount: number;
	} = $props();

	const category = $derived.by(() => {
		if (place.kind !== 'case') return undefined;
		const cat = course()
			.caseCategories()
			.find((c) => c.id === place.caseStudy.category);
		return cat ? tr().category(cat).title : undefined;
	});

	/*
	 * The summary is one line on wide screens. When it is longer than the
	 * card, it runs: it slides slowly to show the rest, waits, and slides
	 * back (paused while hovered). With reduced motion it wraps instead.
	 */
	let box: HTMLElement;
	let text = $state<HTMLElement>();
	let shift = $state(0);
	function measure() {
		if (!box || !text) return;
		const over = text.scrollWidth - box.clientWidth;
		shift = over > 4 ? over : 0;
	}
	onMount(() => {
		const ro = new ResizeObserver(measure);
		ro.observe(box);
		return () => ro.disconnect();
	});
	// Again when the text changes (another lesson or language).
	$effect(() => {
		void lesson.summary;
		requestAnimationFrame(measure);
	});

	const levelLabel = $derived(
		{
			beginner: m.level_beginner(),
			intermediate: m.level_intermediate(),
			advanced: m.level_advanced()
		}[lesson.level]
	);
</script>

<!-- A breadcrumb (with the module's number) and the facts on one line, then the title and summary. -->
<header>
	<div class="top">
		<nav class="crumb" aria-label="Breadcrumb">
			{#if place.kind === 'case' && place.caseStudy.category === 'ideas'}
				<span class="badge" aria-hidden="true">✦</span>
				<a href={routes.ideas(place.site)}>{m.ideas_nav()}</a>
			{:else if place.kind === 'case'}
				<span class="badge" aria-hidden="true">?</span>
				<a href={routes.cases(place.site)}>{m.cases_nav()}</a>
				<span class="sep" aria-hidden="true">›</span>
				<span>{category}</span>
			{:else}
				<span class="badge">{place.module.num || '★'}</span>
				<a href={routes.course(place.subject.id)}>{m.nav_learn()}</a>
				<span class="sep" aria-hidden="true">›</span>
				<a href={routes.course(place.subject.id)}>{place.subject.title}</a>
				<span class="sep" aria-hidden="true">›</span>
				<span>
					{place.module.num ? place.module.title : `${place.module.title} · ${m.hook_crumb()}`}
				</span>
			{/if}
		</nav>
		<span class="facts">
			<span class="chip chip--level">{levelLabel}</span>
			<span class="chip">⏱ {m.minutes({ count: lesson.minutes })}</span>
			<span class="chip">{m.steps_count({ count: stepCount })}</span>
		</span>
	</div>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	<h1>{@html richText(lesson.title)}</h1>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	<p
		class="summary"
		class:running={shift > 0}
		bind:this={box}
		style:--shift="{shift}px"
		style:--run="{Math.max(8, shift / 25)}s"
		title={shift > 0 ? text?.textContent : undefined}
	>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<span bind:this={text}>{@html richText(lesson.summary)}</span>
	</p>
</header>

<style>
	header {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 6px 12px;
	}
	.crumb {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px;
		min-width: 0;
		color: var(--muted);
		font-size: 13px;
		font-weight: 500;
	}
	.crumb a {
		color: var(--brand);
		font-weight: 600;
		text-decoration: none;
	}
	.crumb a:hover {
		text-decoration: underline;
	}
	.sep {
		color: var(--muted-2);
	}
	.badge {
		padding: 2px 8px;
		color: var(--ink);
		font-size: 12px;
		font-weight: 800;
		background: color-mix(in srgb, var(--grad-from) 14%, var(--sheet));
		border-radius: 7px;
	}
	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chip {
		padding: 3px 10px;
		font-size: 12px;
		font-weight: 600;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: 999px;
	}
	.chip--level {
		background: color-mix(in srgb, #f59e0b 16%, var(--sheet));
		border-color: transparent;
	}
	h1 {
		margin: 0;
		font-size: clamp(22px, 2.4vw, 30px);
		font-weight: 800;
		line-height: 1.2;
		letter-spacing: -0.02em;
	}
	/* One line on wide screens; a summary too long for it runs (see the script). */
	.summary {
		margin: 0;
		overflow: hidden;
		color: var(--muted);
		font-size: 14px;
		white-space: nowrap;
	}
	.summary span {
		display: inline-block;
	}
	.summary.running span {
		animation: run var(--run) ease-in-out infinite alternate;
	}
	.summary.running:hover span {
		animation-play-state: paused;
	}
	/* Wait at each end, slide in between. */
	@keyframes run {
		0%,
		15% {
			transform: translateX(0);
		}
		85%,
		100% {
			transform: translateX(calc(-1 * var(--shift)));
		}
	}
	:global([dir='rtl']) .summary.running span {
		animation-name: run-rtl;
	}
	@keyframes run-rtl {
		0%,
		15% {
			transform: translateX(0);
		}
		85%,
		100% {
			transform: translateX(var(--shift));
		}
	}
	/* Narrow screens, and reduced motion: the whole summary, wrapped. */
	@media (max-width: 1080px) {
		.summary {
			white-space: normal;
		}
		.summary.running span {
			animation: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.summary {
			white-space: normal;
		}
		.summary.running span {
			animation: none;
		}
	}
	:global([data-motion='reduce']) .summary {
		white-space: normal;
	}
	:global([data-motion='reduce']) .summary.running span {
		animation: none;
	}
</style>
