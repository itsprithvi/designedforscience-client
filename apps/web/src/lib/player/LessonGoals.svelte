<script lang="ts">
	import type { Lesson } from '@dfs/content';
	import { richText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';

	let { goals, step }: { goals: Lesson['goals']; step: number } = $props();
</script>

<div class="card">
	<div class="head">{m.youll_learn()}</div>
	{#each goals as goal, i (i)}
		<div class="goal" class:met={step >= goal.step}>
			<span class="box">{step >= goal.step ? '✓' : ''}</span>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<span>{@html richText(goal.text)}</span>
		</div>
	{/each}
</div>

<style>
	.card {
		padding: 16px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	.head {
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		font-size: 12px;
		margin-bottom: 8px;
	}
	.goal {
		display: flex;
		gap: 8px;
		align-items: center;
		margin-block: 6px;
		color: var(--muted);
	}
	.goal.met {
		color: var(--ink);
	}
	.box {
		display: grid;
		place-items: center;
		width: 16px;
		height: 16px;
		border: 1.5px solid var(--ink-2);
		border-radius: 4px;
		font-size: 11px;
		flex: none;
	}
	.goal.met .box {
		background: var(--green-2);
	}
</style>
