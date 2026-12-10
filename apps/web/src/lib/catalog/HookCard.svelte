<script lang="ts">
	/* The layer's opening puzzle: the first thing a newcomer to a layer sees. */
	import { richText } from '@dfs/kit-math-2d';
	import type { LayerMeta } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { routes } from '#lib/routes.ts';

	let { subjectId, layer, color }: { subjectId: string; layer: LayerMeta; color: string } =
		$props();

	const hook = $derived(layer.hook);
	const href = $derived(routes.lesson(subjectId, layer.id, hook.id));
</script>

<a class="hook" id="{subjectId}-{layer.id}-hook" {href} style:--mod={`var(--mod-${color})`}>
	<span class="badge">{m.hook_badge()}</span>
	<div class="text">
		<div class="title">
			{#if progress.isDone(hook.id)}<span class="tick" aria-label={m.done()}>✓</span>{/if}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html richText(hook.title)}
		</div>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p>{@html richText(hook.summary)}</p>
	</div>
	<span class="btn btn--primary">
		{m.hook_play()} <span class="arrow" aria-hidden="true">→</span>
	</span>
</a>

<style>
	.hook {
		scroll-margin-top: 84px;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		grid-template-areas: 'badge badge' 'text cta';
		align-items: center;
		gap: 8px 18px;
		padding: 18px 20px;
		background:
			radial-gradient(circle, var(--line-soft) 1px, transparent 1.2px) 0 0 / 18px 18px,
			var(--card);
		border: 1px solid var(--edge);
		border-inline-start: 10px solid var(--mod);
		border-radius: var(--radius);
		box-shadow: var(--pop-shadow);
		text-decoration: none;
		transition: transform 0.15s ease;
	}
	.hook:hover {
		transform: translateY(-2px);
	}
	.badge {
		grid-area: badge;
		justify-self: start;
		padding: 2px 10px;
		border-radius: 999px;
		background: var(--mod);
		font-size: 12px;
		font-weight: 700;
	}
	.text {
		grid-area: text;
		min-width: 0;
	}
	.title {
		font-size: 20px;
		font-weight: 700;
	}
	p {
		margin: 4px 0 0;
		color: var(--muted);
	}
	.tick {
		color: var(--tone-result);
		margin-inline-end: 4px;
	}
	.btn {
		grid-area: cta;
		white-space: nowrap;
	}
	@media (max-width: 600px) {
		.hook {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'badge' 'text' 'cta';
		}
		.btn {
			justify-self: start;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.hook {
			transition: none;
		}
		.hook:hover {
			transform: none;
		}
	}
</style>
