<script lang="ts">
	/*
	 * The lesson's steps as a timeline under the picture: one circle per step
	 * (an icon for its kind: problem, explore, derive…), its number and short
	 * label below. Past steps are ticked, the current one wears the course's
	 * gradient, and while autoplay waits the line fills towards the next one.
	 * Each circle is a link to its step; many steps scroll sideways.
	 */
	import type { Step } from '@dfs/content';
	import { plainText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';
	import { stepHref, type Place } from './place.ts';
	import ChapterIcon from './ChapterIcon.svelte';

	let {
		steps,
		step,
		place,
		lessonId,
		playing,
		countdown
	}: {
		steps: Step[];
		step: number;
		place: Place;
		lessonId: string;
		playing: boolean;
		countdown: { key: number; ms: number } | null;
	} = $props();

	const total = $derived(steps.length);

	// Keep the current step in view when the timeline scrolls sideways.
	let list: HTMLOListElement;
	$effect(() => {
		void step;
		list
			?.querySelector('[aria-current="step"]')
			?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
	});
</script>

<nav class="timeline" aria-label={m.in_this_lesson()}>
	<ol bind:this={list} style:--count={total}>
		{#each steps as s, i (i)}
			{@const n = i + 1}
			<li class:past={n < step} class:current={n === step}>
				{#if n < total}
					<span class="line">
						{#if n < step}<span class="line__fill"></span>{/if}
						{#if n === step && playing && countdown}
							{#key countdown.key}
								<span class="line__wait" style:animation-duration="{countdown.ms}ms"></span>
							{/key}
						{/if}
					</span>
				{/if}
				<a
					href={stepHref(place, lessonId, n)}
					data-sveltekit-reset="false"
					aria-current={n === step ? 'step' : undefined}
					title="{n}. {plainText(s.title)}"
				>
					<span class="dot">
						{#if n < step}
							<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
						{:else}
							<ChapterIcon chapter={s.chapter} />
						{/if}
					</span>
					<span class="label"><b>{n}</b> {plainText(s.short)}</span>
				</a>
			</li>
		{/each}
	</ol>
</nav>

<style>
	.timeline {
		overflow-x: auto;
		scrollbar-width: thin;
	}
	ol {
		display: grid;
		grid-template-columns: repeat(var(--count), minmax(78px, 1fr));
		margin: 0;
		padding: 4px 2px 2px;
		list-style: none;
	}
	li {
		position: relative;
		display: flex;
		justify-content: center;
	}
	/* The line from this step's circle to the next one. */
	.line {
		position: absolute;
		top: 19px;
		inset-inline-start: calc(50% + 22px);
		width: calc(100% - 44px);
		height: 2px;
		overflow: hidden;
		border-radius: 2px;
		background: var(--line);
	}
	.line__fill,
	.line__wait {
		position: absolute;
		inset: 0;
		background: var(--grad);
	}
	.line__wait {
		transform-origin: left center;
		animation: wait linear forwards;
	}
	:global([dir='rtl']) .line__wait {
		transform-origin: right center;
	}
	@keyframes wait {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}
	a {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
		min-width: 0;
		color: var(--muted);
		text-decoration: none;
	}
	.dot {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		color: var(--muted);
		background: var(--sheet);
		border: 1.5px solid var(--line);
		border-radius: 50%;
		transition:
			transform 0.15s ease,
			border-color 0.15s ease;
	}
	.dot :global(svg) {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	a:hover .dot {
		border-color: var(--line-strong);
		transform: translateY(-1px);
	}
	.past .dot {
		color: var(--brand);
		border-color: color-mix(in srgb, var(--brand) 45%, var(--line));
	}
	.current .dot {
		color: var(--on-grad);
		background: var(--grad);
		border-color: transparent;
		box-shadow:
			0 0 0 4px color-mix(in srgb, var(--grad-from) 18%, transparent),
			0 8px 18px -8px var(--glow);
	}
	.label {
		max-width: 100%;
		padding-inline: 4px;
		font-size: 12px;
		line-height: 1.3;
		text-align: center;
		overflow-wrap: anywhere;
	}
	.label b {
		font-weight: 700;
	}
	.current .label {
		color: var(--brand);
		font-weight: 700;
	}
</style>
