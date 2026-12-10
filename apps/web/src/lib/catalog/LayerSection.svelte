<script lang="ts">
	/* One layer of a subject: heading, its hook puzzle, then its modules. */
	import type { LayerMeta, ModuleMeta } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import HookCard from './HookCard.svelte';
	import ModuleSection from './ModuleSection.svelte';

	let {
		subjectId,
		layer,
		index,
		modules,
		hidden = false
	}: {
		subjectId: string;
		layer: LayerMeta;
		index: number;
		modules: ModuleMeta[];
		/** Not the selected layer: kept in the page (for search and no-JS) but not shown. */
		hidden?: boolean;
	} = $props();

	const lessons = $derived(modules.reduce((n, mod) => n + mod.lessons.length, 0));
</script>

<section
	class="layer"
	id="{subjectId}-{layer.id}"
	{hidden}
	aria-labelledby="{subjectId}-{layer.id}-title"
>
	<header>
		<span class="step">{m.layer_label({ n: index + 1 })}</span>
		<h3 id="{subjectId}-{layer.id}-title">{layer.title}</h3>
		<p>{layer.summary}</p>
		{#if modules.length}
			<span class="count">
				{(modules.length === 1 ? m.modules_count_one : m.modules_count)({ count: modules.length })} ·
				{(lessons === 1 ? m.lessons_count_one : m.lessons_count)({ count: lessons })}
			</span>
		{/if}
	</header>
	<HookCard {subjectId} {layer} color={modules[0]?.color ?? 'sand'} />
	{#each modules as module (module.id)}
		<ModuleSection {subjectId} {module} />
	{/each}
</section>

<style>
	.layer {
		display: flex;
		flex-direction: column;
		gap: 18px;
		scroll-margin-top: 84px;
	}
	.layer[hidden] {
		display: none;
	}
	header {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: baseline;
		gap: 2px 12px;
	}
	.step {
		grid-column: 1 / -1;
		color: var(--muted);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	h3 {
		margin: 0;
		font-size: 26px;
	}
	.count {
		grid-row: 2;
		grid-column: 2;
		color: var(--muted);
		font-size: 12px;
		white-space: nowrap;
	}
	p {
		grid-column: 1 / -1;
		margin: 0;
		color: var(--muted);
	}
</style>
