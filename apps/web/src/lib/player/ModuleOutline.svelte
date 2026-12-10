<script lang="ts">
	/*
	 * The player's course menu: a header with the course's progress, a search
	 * box that filters lessons by title, then each layer (its puzzle and its
	 * modules). A module is a card with its number, title and how many of its
	 * lessons are done; the current one starts open, the others fold away.
	 */
	import { tick } from 'svelte';
	import { plainText, richText } from '@dfs/kit-math-2d';
	import { layerModules, type ModuleMeta, type SubjectMeta } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { routes } from '#lib/routes.ts';

	let {
		subject,
		module,
		currentId,
		drawer = false
	}: {
		subject: SubjectMeta;
		module: ModuleMeta;
		currentId: string;
		/** Shown inside the pop-out drawer, which scrolls itself. */
		drawer?: boolean;
	} = $props();

	const layers = $derived(
		subject.layers
			.map((layer) => ({ layer, modules: layerModules(subject, layer.id) }))
			.filter((l) => l.modules.length > 0)
	);
	const done = (mod: ModuleMeta) => mod.lessons.filter((l) => progress.isDone(l.id)).length;
	const allLessons = $derived(
		layers.flatMap(({ layer, modules }) => [
			{ lesson: layer.hook, mod: undefined as ModuleMeta | undefined, moduleId: layer.id },
			...modules.flatMap((mod) => mod.lessons.map((lesson) => ({ lesson, mod, moduleId: mod.id })))
		])
	);
	const total = $derived(allLessons.length);
	const finished = $derived(allLessons.filter((l) => progress.isDone(l.lesson.id)).length);

	let query = $state('');
	const matches = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return null;
		return allLessons.filter((l) => plainText(l.lesson.title).toLowerCase().includes(q));
	});

	let list: HTMLElement;
	// Keep the current lesson in view when the menu is taller than the screen.
	$effect(() => {
		void currentId;
		void tick().then(() =>
			list?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
		);
	});
</script>

<aside class="outline" class:drawer>
	<div class="head">
		<div class="head__title">{m.course()}</div>
		<div class="head__sub">{m.course_progress({ done: finished, total })}</div>
		<div class="bar"><span style:width="{total ? (finished / total) * 100 : 0}%"></span></div>
	</div>
	<label class="search">
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
		</svg>
		<span class="sr-only">{m.search_lessons()}</span>
		<input type="search" placeholder={m.search_lessons()} bind:value={query} />
	</label>

	<div class="scroll" bind:this={list}>
		{#if matches}
			{#if matches.length}
				<ul class="lessons">
					{#each matches as { lesson, mod, moduleId } (lesson.id)}
						<li>
							<a
								class="item"
								aria-current={lesson.id === currentId ? 'page' : undefined}
								href={routes.lesson(subject.id, moduleId, lesson.id)}
							>
								<span class="state" class:done={progress.isDone(lesson.id)}>
									{progress.isDone(lesson.id) ? '✓' : ''}
								</span>
								<span class="item__text">
									<!-- eslint-disable-next-line svelte/no-at-html-tags -->
									<span>{@html richText(lesson.title)}</span>
									{#if mod}<small>{mod.num}. {mod.title}</small>{/if}
								</span>
							</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="none">{m.search_none()}</p>
			{/if}
		{:else}
			<!-- Re-open the right branch when the learner moves to another module. -->
			{#key module.id}
				{#each layers as { layer, modules } (layer.id)}
					<section class="layer">
						<div class="layer__name">{layer.title}</div>
						<a
							class="hook"
							aria-current={layer.hook.id === currentId ? 'page' : undefined}
							href={routes.lesson(subject.id, layer.id, layer.hook.id)}
						>
							<span class="hook__star" aria-hidden="true">
								{progress.isDone(layer.hook.id) ? '✓' : '★'}
							</span>
							<!-- eslint-disable-next-line svelte/no-at-html-tags -->
							<span>{@html richText(layer.hook.title)}</span>
						</a>
						{#each modules as mod (mod.id)}
							<details
								class="module"
								open={mod.id === module.id}
								style:--mod="var(--mod-{mod.color})"
							>
								<summary>
									<span class="num">{mod.num}</span>
									<span class="module__text">
										<span class="module__title">{mod.title}</span>
										<small>
											{m.module_progress({ done: done(mod), total: mod.lessons.length })}
										</small>
									</span>
									<svg class="chev" viewBox="0 0 24 24" aria-hidden="true">
										<path d="m6 9 6 6 6-6" />
									</svg>
								</summary>
								<ul class="lessons">
									{#each mod.lessons as l (l.id)}
										<li>
											<a
												class="item"
												aria-current={l.id === currentId ? 'page' : undefined}
												href={routes.lesson(subject.id, mod.id, l.id)}
											>
												<span class="state" class:done={progress.isDone(l.id)}>
													{progress.isDone(l.id) ? '✓' : ''}
												</span>
												<!-- eslint-disable-next-line svelte/no-at-html-tags -->
												<span class="item__text">{@html richText(l.title)}</span>
												<span class="mins">{m.minutes({ count: l.minutes })}</span>
											</a>
										</li>
									{/each}
								</ul>
							</details>
						{/each}
					</section>
				{/each}
			{/key}
		{/if}
	</div>
</aside>

<style>
	.outline {
		position: sticky;
		top: calc(var(--topbar-h) + 16px);
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-height: calc(100vh - var(--topbar-h) - 32px);
		padding: 16px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
	}
	.outline.drawer {
		position: static;
		max-height: none;
		border: none;
		box-shadow: none;
		background: transparent;
		padding: 4px;
	}
	.head__title {
		font-size: 18px;
		font-weight: 800;
	}
	.head__sub {
		color: var(--muted);
		font-size: 13px;
	}
	.bar {
		height: 6px;
		margin-top: 10px;
		overflow: hidden;
		background: var(--line-soft);
		border-radius: 99px;
	}
	.bar span {
		display: block;
		height: 100%;
		background: var(--grad);
		border-radius: 99px;
	}
	.search {
		display: flex;
		align-items: center;
		gap: 8px;
		height: 42px;
		padding-inline: 12px;
		color: var(--muted);
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: 12px;
	}
	.search:focus-within {
		border-color: var(--brand);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--brand) 15%, transparent);
	}
	.search svg {
		flex: none;
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
	}
	.search input {
		flex: 1;
		min-width: 0;
		color: var(--ink);
		font: inherit;
		background: none;
		border: none;
		outline: none;
	}
	.scroll {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		margin-inline: -4px;
		padding-inline: 4px;
		scrollbar-width: thin;
	}
	.drawer .scroll {
		overflow: visible;
	}
	.layer {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-bottom: 14px;
	}
	.layer__name {
		margin-top: 2px;
		color: var(--muted);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	.hook {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 10px;
		color: var(--ink-2);
		font-size: 14px;
		font-style: italic;
		text-decoration: none;
		border-radius: 10px;
	}
	.hook:hover {
		background: var(--paper-2);
	}
	.hook[aria-current='page'] {
		background: color-mix(in srgb, var(--grad-from) 10%, var(--sheet));
		font-weight: 600;
	}
	.hook__star {
		color: #f59e0b;
	}
	.module {
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: 14px;
	}
	.module[open] {
		box-shadow: var(--card-shadow);
	}
	summary {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 10px 12px;
		list-style: none;
		cursor: pointer;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.num {
		display: grid;
		place-items: center;
		flex: none;
		width: 32px;
		height: 32px;
		font-size: 13px;
		font-weight: 800;
		background: var(--mod);
		border-radius: 9px;
	}
	.module__text {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-width: 0;
	}
	.module__title {
		font-size: 14px;
		font-weight: 700;
		line-height: 1.3;
	}
	small {
		color: var(--muted);
		font-size: 12px;
	}
	.chev {
		flex: none;
		width: 18px;
		height: 18px;
		fill: none;
		stroke: var(--muted);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 0.15s ease;
	}
	.module[open] .chev {
		transform: rotate(180deg);
	}
	.lessons {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin: 0;
		padding: 0 6px 8px;
		list-style: none;
	}
	.item {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 8px;
		color: var(--ink-2);
		font-size: 14px;
		line-height: 1.35;
		text-decoration: none;
		border-radius: 10px;
	}
	.item:hover {
		background: var(--paper-2);
	}
	.item[aria-current='page'] {
		color: var(--ink);
		font-weight: 700;
		background: color-mix(in srgb, var(--grad-from) 12%, var(--sheet));
	}
	.item__text {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-width: 0;
	}
	.state {
		display: grid;
		place-items: center;
		flex: none;
		width: 20px;
		height: 20px;
		color: var(--on-grad);
		font-size: 11px;
		border: 1.5px solid var(--line-strong);
		border-radius: 50%;
	}
	.state.done {
		background: var(--grad);
		border-color: transparent;
	}
	.item[aria-current='page'] .state:not(.done) {
		border-color: var(--brand);
		border-width: 2px;
		border-top-color: transparent;
	}
	.mins {
		flex: none;
		color: var(--muted);
		font-size: 12px;
		font-weight: 500;
	}
	.none {
		margin: 8px 4px;
		color: var(--muted);
	}
</style>
