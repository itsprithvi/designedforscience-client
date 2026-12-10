<script lang="ts">
	/*
	 * The control bar under the picture: Previous · where you are · ▶ autoplay
	 * · speed, replay, full screen · Next. On the last step, Next becomes what
	 * comes after the lesson (its quiz, the next lesson or case study). The
	 * step-by-step timeline above it is StepTimeline.
	 */
	import { plainText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';
	import { type Speed } from '#lib/state/autoplay.svelte.ts';

	let {
		step,
		total,
		label,
		playing,
		speed,
		fullscreen,
		next,
		onspeed,
		ontoggle,
		onback,
		onnext,
		onreplay,
		onfullscreen
	}: {
		step: number;
		total: number;
		/** The current step's short label. */
		label: string;
		/** Autoplay is on. */
		playing: boolean;
		speed: Speed;
		/** The picture is shown full screen. */
		fullscreen: boolean;
		/** What comes after the lesson, offered in place of Next on the last step. */
		next?: { href: string; label: string };
		onspeed: (speed: Speed) => void;
		ontoggle: () => void;
		onback: () => void;
		onnext: () => void;
		onreplay: () => void;
		onfullscreen: () => void;
	} = $props();

	const speedLabel: Record<Speed, string> = { fast: '0.5×', medium: '1×', slow: '2×' };
	/** Time multipliers in rising order: 0.5× (1 s a step), 1× (2 s), 2× (4 s). */
	const ORDER = ['fast', 'medium', 'slow'] as const;
</script>

<div class="bar">
	<button class="btn side" disabled={step === 1} onclick={onback} title="{m.back()} (←)">
		<span class="arrow" aria-hidden="true">←</span>
		<span class="side__text">{m.back()}</span>
	</button>

	<span class="where">
		<span class="count">{m.step_of({ step, total })}</span>
		<span class="short">· {plainText(label)}</span>
	</span>

	<div class="middle">
		<button
			class="play"
			class:on={playing}
			aria-pressed={playing}
			onclick={ontoggle}
			aria-label={m.autoplay()}
			title="{m.autoplay()} (P)"
		>
			{#if playing}
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5v14M15.5 5v14" /></svg>
			{:else}
				<svg viewBox="0 0 24 24" aria-hidden="true"><path class="solid" d="M8 5v14l11-7z" /></svg>
			{/if}
		</button>
		<label class="speed">
			<span class="sr-only">{m.autoplay_speed()}</span>
			<select
				class="control"
				value={speed}
				title={m.autoplay_speed()}
				onchange={(e) => onspeed(e.currentTarget.value as Speed)}
			>
				{#each ORDER as s (s)}
					<option value={s}>{speedLabel[s]}</option>
				{/each}
			</select>
		</label>
		<button class="icon" onclick={onreplay} aria-label={m.replay()} title="{m.replay()} (R)">
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
			</svg>
		</button>
		<button
			class="icon wide-only"
			onclick={onfullscreen}
			aria-pressed={fullscreen}
			aria-label={fullscreen ? m.exit_fullscreen() : m.fullscreen()}
			title={fullscreen ? m.exit_fullscreen() : m.fullscreen()}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				{#if fullscreen}
					<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
				{:else}
					<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
				{/if}
			</svg>
		</button>
	</div>

	{#if step === total && next}
		<!-- `next.href` comes from nextHref(), already resolved. -->
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a class="btn btn--primary side" href={next.href}>
			<span class="side__text">{next.label}</span>
			<span class="arrow" aria-hidden="true">→</span>
		</a>
	{:else}
		<button
			class="btn btn--primary side"
			disabled={step === total}
			onclick={onnext}
			aria-label={m.next()}
			title="{m.next()} (→)"
		>
			<span class="side__text">{m.next()}</span>
			<span class="arrow" aria-hidden="true">→</span>
		</button>
	{/if}
</div>

<style>
	.bar {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 12px;
	}
	.side {
		flex: none;
		padding: 9px 16px;
	}
	.where {
		display: flex;
		gap: 6px;
		min-width: 0;
		font-size: 14px;
		white-space: nowrap;
	}
	.count {
		color: var(--muted);
	}
	.short {
		overflow: hidden;
		text-overflow: ellipsis;
		font-weight: 700;
	}
	.middle {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-inline-start: auto;
	}
	.play {
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		padding: 0;
		color: var(--on-grad);
		background: var(--grad);
		border: none;
		border-radius: 50%;
		box-shadow:
			0 0 0 4px color-mix(in srgb, var(--grad-from) 16%, transparent),
			0 10px 22px -10px var(--glow);
		cursor: pointer;
		transition: transform 0.15s ease;
	}
	.play:hover {
		transform: scale(1.05);
	}
	.play svg {
		width: 22px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
	}
	.play .solid {
		fill: currentColor;
		stroke-width: 1.5;
		stroke-linejoin: round;
	}
	.icon {
		display: grid;
		place-items: center;
		width: 38px;
		height: 38px;
		padding: 0;
		color: var(--ink-2);
		background: transparent;
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		cursor: pointer;
	}
	.icon:hover {
		background: var(--paper-2);
		border-color: var(--edge);
	}
	.icon svg {
		width: 19px;
		height: 19px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.9;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.speed select {
		height: 38px;
		font-size: 13px;
		font-weight: 600;
		box-shadow: none;
	}
	@media (max-width: 1080px) {
		.where {
			display: none;
		}
		.middle {
			margin-inline: auto;
		}
	}
	/* Phones: icons only on the sides, and no full screen (the phone is the screen). */
	@media (max-width: 560px) {
		.bar {
			gap: 6px;
			padding: 8px;
		}
		.side {
			padding: 9px 12px;
		}
		.side__text {
			display: none;
		}
		.wide-only {
			display: none;
		}
		a.side .side__text {
			display: inline;
		}
	}
</style>
