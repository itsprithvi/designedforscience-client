<script lang="ts">
	/*
	 * The player's menu for case studies: every category and its cases. Inside
	 * a big idea it lists the big ideas instead.
	 */
	import { tick } from 'svelte';
	import { richText } from '@dfs/kit-math-2d';
	import { IDEAS } from '@dfs/content';
	import { course, currentSite } from '#lib/courses.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { routes } from '#lib/routes.ts';
	import { tr } from '#lib/i18n/content.ts';

	let { currentId, drawer = false }: { currentId: string; drawer?: boolean } = $props();

	const ideas = $derived(course().isIdea(currentId));
	const categories = $derived(
		ideas
			? [{ id: IDEAS, title: m.ideas_nav(), cases: course().allIdeas() }]
			: course()
					.caseCategories()
					.map((c) => ({ ...tr().category(c), cases: course().casesIn(c.id) }))
					.filter((c) => c.cases.length > 0)
	);
	const currentCategory = $derived(course().getCase(currentId)?.category);

	let list: HTMLElement;
	$effect(() => {
		void currentId;
		void tick().then(() =>
			list?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
		);
	});
</script>

<aside class="outline" class:drawer bind:this={list}>
	<a
		class="outline__head"
		href={ideas ? routes.ideas(currentSite()!) : routes.cases(currentSite()!)}
	>
		{ideas ? m.ideas_nav() : m.cases_nav()}
	</a>
	{#key currentCategory}
		<ul class="cats">
			{#each categories as cat (cat.id)}
				<li>
					<details open={cat.id === currentCategory}>
						<summary>
							<span class="cat__name">{cat.title}</span>
							<span class="count">{cat.cases.length}</span>
						</summary>
						<ul class="cases">
							{#each cat.cases as c (c.lesson.id)}
								<li>
									<a
										class="item"
										aria-current={c.lesson.id === currentId ? 'page' : undefined}
										href={routes.story(currentSite()!, c)}
									>
										<span class="state" class:done={progress.isDone(c.lesson.id)}>
											{progress.isDone(c.lesson.id) ? '✓' : '○'}
										</span>
										<!-- eslint-disable-next-line svelte/no-at-html-tags -->
										<span>{@html richText(tr().lesson(c.lesson).title)}</span>
									</a>
								</li>
							{/each}
						</ul>
					</details>
				</li>
			{/each}
		</ul>
	{/key}
</aside>

<style>
	.outline {
		position: sticky;
		top: 76px;
		max-height: calc(100vh - 92px);
		overflow-y: auto;
		padding: 6px;
		/* A lane for the scrollbar, so it never covers the items (or their shadows). */
		padding-inline-end: 14px;
		scrollbar-gutter: stable;
		scrollbar-width: thin;
	}
	.outline.drawer {
		position: static;
		max-height: none;
		overflow: visible;
		padding-inline-end: 6px;
	}
	.outline__head {
		display: block;
		margin-bottom: 12px;
		font-weight: 700;
		text-decoration: none;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.cats {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	summary {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 8px;
		border: 1px solid var(--edge);
		border-radius: 8px;
		background: var(--card);
		font-weight: 700;
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary::after {
		content: '▸';
		color: var(--muted);
		transition: transform 0.15s ease;
	}
	details[open] > summary {
		border-color: var(--brand);
		border-inline-start: 5px solid var(--brand);
	}
	details[open] > summary::after {
		transform: rotate(90deg);
	}
	.cat__name {
		flex: 1;
	}
	.count {
		color: var(--muted);
		font-size: 12px;
		font-weight: 400;
	}
	.cases {
		margin: 6px 0 2px;
		padding-inline-start: 10px;
		border-inline-start: 1px solid var(--edge);
	}
	.item {
		display: flex;
		gap: 8px;
		padding: 5px 8px;
		border: 1.5px solid transparent;
		border-radius: 8px;
		font-size: 13px;
		text-decoration: none;
	}
	.item:hover {
		background: var(--card);
	}
	.item[aria-current='page'] {
		background: var(--brand-soft);
		border-color: var(--brand);
		box-shadow: var(--pop-shadow);
		font-weight: 600;
	}
	.state.done {
		color: var(--tone-result);
	}
	@media (prefers-reduced-motion: reduce) {
		summary::after {
			transition: none;
		}
	}
</style>
