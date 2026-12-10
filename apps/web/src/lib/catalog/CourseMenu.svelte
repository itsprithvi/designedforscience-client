<script lang="ts">
	/*
	 * Left-hand course menu: the layers, and under the open layer its puzzle
	 * and modules with progress. On narrow screens it becomes a row of layer
	 * tabs above the content.
	 */
	import { richText } from '@dfs/kit-math-2d';
	import type { LayerMeta, Level, ModuleMeta } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import { progress } from '#lib/state/progress.svelte.ts';

	let {
		subjectId,
		layers,
		selected,
		current,
		onpick
	}: {
		subjectId: string;
		layers: { layer: LayerMeta; modules: ModuleMeta[] }[];
		selected: Level;
		/** Id of the module (or layer) last jumped to, for highlighting. */
		current: string;
		/** Open a layer, and optionally jump to a module (or the puzzle) inside it. */
		onpick: (layer: Level, target?: string) => void;
	} = $props();

	const done = (mod: ModuleMeta) => mod.lessons.filter((l) => progress.isDone(l.id)).length;

	function click(e: MouseEvent, layer: Level, target?: string) {
		e.preventDefault();
		onpick(layer, target);
	}
</script>

<nav class="menu" aria-label={m.choose_layer()}>
	<div class="head">{m.choose_layer()}</div>
	<ol class="layers">
		{#each layers as { layer, modules }, i (layer.id)}
			{@const open = layer.id === selected}
			<li class="layer" class:open style:--mod={`var(--mod-${modules[0]?.color ?? 'sand'})`}>
				<a
					class="layer__link"
					href="#{subjectId}-{layer.id}"
					aria-current={open ? 'true' : undefined}
					onclick={(e) => click(e, layer.id)}
				>
					<span class="n">{i + 1}</span>
					<span class="layer__text">
						<span class="layer__name">{layer.title}</span>
						{#if modules.length}
							<span class="layer__count">
								{(modules.length === 1 ? m.modules_count_one : m.modules_count)({
									count: modules.length
								})}
							</span>
						{/if}
					</span>
				</a>
				{#if open}
					<ul class="modules">
						<li>
							<a
								class="item item--hook"
								class:active={current === `${subjectId}-${layer.id}-hook`}
								href="#{subjectId}-{layer.id}-hook"
								onclick={(e) => click(e, layer.id, `${subjectId}-${layer.id}-hook`)}
							>
								<span class="num">★</span>
								<span class="title">
									{#if progress.isDone(layer.hook.id)}<span class="tick">✓</span>{/if}
									<!-- eslint-disable-next-line svelte/no-at-html-tags -->
									{@html richText(layer.hook.title)}
								</span>
							</a>
						</li>
						{#each modules as mod (mod.id)}
							{@const d = done(mod)}
							<li>
								<a
									class="item"
									class:active={current === `${subjectId}-${mod.id}`}
									href="#{subjectId}-{mod.id}"
									onclick={(e) => click(e, layer.id, `${subjectId}-${mod.id}`)}
									style:--mod={`var(--mod-${mod.color})`}
								>
									<span class="num">{mod.num}</span>
									<span class="title">{mod.title}</span>
									<span class="prog" class:full={d === mod.lessons.length}>
										{d}/{mod.lessons.length}
									</span>
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ol>
</nav>

<style>
	.menu {
		position: sticky;
		top: 76px;
		max-height: calc(100vh - 92px);
		overflow-y: auto;
		padding: 14px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	.head {
		margin-bottom: 10px;
		color: var(--muted);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	ol,
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.layers {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.layer__link {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 10px;
		border: 1px solid var(--edge);
		border-radius: var(--radius-sm);
		background: var(--card);
		text-decoration: none;
	}
	.layer.open .layer__link {
		border-color: var(--brand);
		border-inline-start: 6px solid var(--mod);
		box-shadow: var(--pop-shadow);
	}
	.n {
		display: grid;
		place-items: center;
		flex: none;
		width: 26px;
		height: 26px;
		border-radius: 50%;
		background: var(--mod);
		font-weight: 700;
		font-size: 13px;
	}
	.layer__text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	.layer__name {
		font-weight: 700;
	}
	.layer__count {
		color: var(--muted);
		font-size: 12px;
	}
	.modules {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin: 8px 0 4px;
		padding-inline-start: 8px;
		border-inline-start: 2px solid var(--line);
	}
	.item {
		display: grid;
		grid-template-columns: 26px minmax(0, 1fr) auto;
		align-items: baseline;
		gap: 6px;
		padding: 6px 8px;
		border-radius: var(--radius-sm);
		font-size: 13px;
		text-decoration: none;
	}
	.item:hover {
		background: var(--card);
	}
	.item.active {
		background: var(--card);
		box-shadow: inset 3px 0 0 var(--mod);
	}
	.num {
		color: var(--muted);
		font-weight: 700;
	}
	.item--hook .num {
		color: var(--brand);
	}
	.item--hook .title {
		font-style: italic;
	}
	.prog {
		color: var(--muted);
		font-size: 11px;
	}
	.prog.full,
	.tick {
		color: var(--tone-result);
	}
	.tick {
		margin-inline-end: 3px;
	}

	/* Narrow screens: a row of layer tabs; modules are in the page below. */
	@media (max-width: 860px) {
		.menu {
			position: static;
			max-height: none;
			padding: 10px;
		}
		.layers {
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
			gap: 6px;
		}
		.layer__link {
			justify-content: center;
			padding: 8px 6px;
		}
		.layer__name {
			font-size: 14px;
		}
		.modules,
		.layer__count {
			display: none;
		}
	}
	@media (max-width: 480px) {
		.n {
			display: none;
		}
		.layer__link {
			padding: 8px 4px;
		}
		.layer.open .layer__link {
			border-inline-start-width: 4px;
		}
		.layer__text {
			text-align: center;
		}
		/* Long names ("Intermediate", "Fortgeschritten") wrap instead of spilling out. */
		.layer__name {
			font-size: 13px;
			line-height: 1.25;
			overflow-wrap: anywhere;
			hyphens: auto;
		}
	}
</style>
