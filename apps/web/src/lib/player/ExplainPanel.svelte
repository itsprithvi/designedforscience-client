<script lang="ts">
	/*
	 * The panel beside the picture, with two tabs. "Explain": the step's kind
	 * and number, its title, the explanation (with its key idea, tip or
	 * warning), then what the lesson teaches (or, in a case study, the course
	 * ideas it uses). "Steps": every step of the lesson, to jump to any of them.
	 */
	import type { Lesson, Step } from '@dfs/content';
	import { plainText, richText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';
	import { stepHref, type Place } from './place.ts';
	import StepCaption from './StepCaption.svelte';
	import LessonGoals from './LessonGoals.svelte';
	import UsedHere from './UsedHere.svelte';
	import ChapterIcon from './ChapterIcon.svelte';
	import { chapterName } from './chapters.ts';

	let {
		place,
		lesson,
		current,
		step,
		english
	}: {
		place: Place;
		lesson: Lesson;
		current: Step;
		step: number;
		english: boolean;
	} = $props();

	let tab = $state<'explain' | 'steps'>('explain');
	const total = $derived(lesson.steps.length);
	// Back to the explanation whenever the step changes (e.g. picked from the list).
	$effect(() => {
		void step;
		tab = 'explain';
	});
</script>

<aside class="panel">
	<div class="tabs" role="tablist">
		<button
			role="tab"
			class:on={tab === 'explain'}
			aria-selected={tab === 'explain'}
			onclick={() => (tab = 'explain')}
		>
			{m.tab_explain()}
		</button>
		<button
			role="tab"
			class:on={tab === 'steps'}
			aria-selected={tab === 'steps'}
			onclick={() => (tab = 'steps')}
		>
			{m.tab_steps({ count: total })}
		</button>
	</div>

	<div class="body" role="tabpanel">
		{#if tab === 'explain'}
			<div class="kind">
				<span class="chapter">
					<ChapterIcon chapter={current.chapter} />{chapterName(current.chapter)}
				</span>
				<span class="of">{m.step_of({ step, total })}</span>
			</div>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<h2>{@html richText(current.title)}</h2>
			<StepCaption {current} {step} {english} />
			{#if lesson.goals.length}
				<LessonGoals goals={lesson.goals} {step} />
			{/if}
			{#if place.kind === 'case'}
				<UsedHere caseStudy={place.caseStudy} />
			{/if}
		{:else}
			<ol class="steps">
				{#each lesson.steps as s, i (i)}
					{@const n = i + 1}
					<li>
						<a
							href={stepHref(place, lesson.id, n)}
							data-sveltekit-reset="false"
							class:past={n < step}
							class:current={n === step}
							aria-current={n === step ? 'step' : undefined}
						>
							<span class="n">{n < step ? '✓' : n}</span>
							<span class="t">
								<span class="t__kind">{chapterName(s.chapter)}</span>
								<span class="t__title">{plainText(s.title)}</span>
							</span>
						</a>
					</li>
				{/each}
			</ol>
		{/if}
	</div>
</aside>

<style>
	.panel {
		display: flex;
		flex-direction: column;
		min-height: 0;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
	}
	.tabs {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4px;
		margin: 12px 12px 0;
		padding: 4px;
		background: var(--paper-2);
		border-radius: 14px;
	}
	.tabs button {
		height: 38px;
		color: var(--muted);
		font-weight: 600;
		background: transparent;
		border: none;
		border-radius: 10px;
		cursor: pointer;
	}
	.tabs button.on {
		color: var(--ink);
		background: var(--sheet);
		box-shadow: var(--card-shadow);
	}
	.body {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		padding: 18px 20px 20px;
	}
	.kind {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		margin-bottom: 10px;
	}
	.chapter {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		color: var(--brand);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		background: color-mix(in srgb, var(--grad-from) 12%, var(--sheet));
		border-radius: 999px;
	}
	.chapter :global(svg) {
		width: 14px;
		height: 14px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.of {
		color: var(--muted);
		font-size: 13px;
		font-weight: 600;
	}
	h2 {
		margin: 0 0 12px;
		font-size: 22px;
		font-weight: 800;
		line-height: 1.25;
		letter-spacing: -0.015em;
	}
	.body :global(.caption) {
		font-size: 15.5px;
		line-height: 1.65;
	}
	.body :global(.card) {
		margin-top: 16px;
	}
	.steps {
		display: flex;
		flex-direction: column;
		gap: 4px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.steps a {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 8px 10px;
		color: var(--ink);
		text-decoration: none;
		border-radius: 12px;
	}
	.steps a:hover {
		background: var(--paper-2);
	}
	.steps a.current {
		background: color-mix(in srgb, var(--grad-from) 10%, var(--sheet));
	}
	.n {
		display: grid;
		place-items: center;
		flex: none;
		width: 30px;
		height: 30px;
		color: var(--muted);
		font-size: 13px;
		font-weight: 700;
		border: 1.5px solid var(--line);
		border-radius: 50%;
	}
	.past .n {
		color: var(--brand);
		border-color: color-mix(in srgb, var(--brand) 45%, var(--line));
	}
	.current .n {
		color: var(--on-grad);
		background: var(--grad);
		border-color: transparent;
	}
	.t {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	.t__kind {
		color: var(--muted);
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	.t__title {
		font-weight: 600;
		line-height: 1.35;
	}
</style>
