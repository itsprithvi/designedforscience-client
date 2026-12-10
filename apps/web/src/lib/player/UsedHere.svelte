<script lang="ts">
	/* The course lessons a case study relies on ("Maths used here"…), linked so learners can go back and learn them. */
	import { richText } from '@dfs/kit-math-2d';
	import type { CaseMeta } from '@dfs/content';
	import { course, currentSite } from '#lib/courses.ts';
	import { siteText } from '#lib/i18n/site-text.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { routes } from '#lib/routes.ts';
	import { tr } from '#lib/i18n/content.ts';

	let { caseStudy }: { caseStudy: CaseMeta } = $props();

	const used = $derived(course().lessonsUsedBy(caseStudy));
</script>

<section class="card" aria-labelledby="used-here">
	<h3 id="used-here">{siteText(currentSite()!).usedHere()}</h3>
	<ul>
		{#each used as r (r.lesson.id)}
			<li>
				<a href={routes.lesson(r.subject.id, r.module.id, r.lesson.id)}>
					<span class="state" class:done={progress.isDone(r.lesson.id)}>
						{progress.isDone(r.lesson.id) ? '✓' : '○'}
					</span>
					<span>
						<!-- eslint-disable-next-line svelte/no-at-html-tags -->
						<span class="title">{@html richText(tr().lesson(r.lesson).title)}</span>
						<span class="where">{r.module.num}. {tr().module(r.subject.id, r.module).title}</span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	.card {
		padding: 16px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	h3 {
		margin: 0 0 10px;
		color: var(--muted);
		font-size: 12px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	ul {
		display: flex;
		flex-direction: column;
		gap: 4px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	a {
		display: flex;
		gap: 8px;
		padding: 6px 8px;
		border-radius: 8px;
		text-decoration: none;
	}
	a:hover {
		background: var(--card);
	}
	.title {
		display: block;
		font-weight: 600;
		font-size: 14px;
	}
	.where {
		display: block;
		color: var(--muted);
		font-size: 12px;
	}
	.state.done {
		color: var(--tone-result);
	}
</style>
