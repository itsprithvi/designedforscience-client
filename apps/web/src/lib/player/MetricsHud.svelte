<script lang="ts">
	import type { Lesson, Step } from '@dfs/content';
	import { richText } from '@dfs/kit-math-2d';

	let {
		metrics,
		values
	}: {
		metrics: Lesson['metrics'];
		values: Step['metrics'];
	} = $props();

	/** Metrics the current step hasn't revealed yet show as "?". */
	const valueOf = (key: string) => values?.[key] ?? '?';
	const fmt = (v: string | number) =>
		typeof v === 'number' ? v.toLocaleString('en').replace('-', '−') : richText(v);
</script>

<div class="hud">
	{#each metrics as metric (metric.key)}
		<div class="metric" class:unknown={valueOf(metric.key) === '?'}>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<span class="metric__label">{@html richText(metric.label)}</span>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<span class="metric__value math-ltr">{@html fmt(valueOf(metric.key))}</span>
		</div>
	{/each}
</div>

<style>
	.hud {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		align-items: flex-start;
	}
	.metric {
		display: flex;
		flex-direction: column;
		min-width: 104px;
		padding: 8px 14px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: 14px;
		box-shadow: var(--card-shadow);
	}
	.metric__label {
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--muted);
	}
	.metric__value {
		font-size: 19px;
		font-weight: 800;
	}
	.metric.unknown .metric__value {
		color: var(--tone-unknown);
	}
</style>
