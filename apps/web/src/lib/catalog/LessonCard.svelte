<script lang="ts">
	import { richText } from '@dfs/kit-math-2d';
	import type { LessonMeta } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { routes } from '#lib/routes.ts';

	let { subjectId, moduleId, lesson }: { subjectId: string; moduleId: string; lesson: LessonMeta } =
		$props();

	const p = $derived(progress.get(lesson.id));
	const inProgress = $derived(Boolean(p && !p.completedAt));
	const href = $derived(routes.lesson(subjectId, moduleId, lesson.id, inProgress ? p!.last : 1));
</script>

<a class="lesson" {href}>
	<div class="lesson__title">
		{#if progress.isDone(lesson.id)}<span class="tick" aria-label={m.done()}>✓</span>{/if}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html richText(lesson.title)}
	</div>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	<p class="lesson__summary">{@html richText(lesson.summary)}</p>
	<div class="chips">
		<span class="chip">⏱ {m.minutes({ count: lesson.minutes })}</span>
		<span class="chip">{m.steps_count({ count: lesson.stepCount })}</span>
	</div>
	<span class="btn btn--primary">
		{inProgress ? m.continue() : m.start()} <span class="arrow" aria-hidden="true">→</span>
	</span>
</a>

<style>
	.lesson {
		display: flex;
		flex-direction: column;
		gap: 10px;
		height: 100%;
		padding: 16px;
		background: var(--card);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--pop-shadow);
		text-decoration: none;
	}
	.lesson__title {
		font-weight: 700;
		font-size: 16px;
	}
	.lesson__summary {
		margin: 0;
		color: var(--muted);
		flex: 1;
	}
	.tick {
		color: var(--tone-result);
		margin-inline-end: 4px;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chip {
		padding: 2px 9px;
		border: 1.3px solid var(--line-strong);
		border-radius: 999px;
		font-size: 12px;
	}
	.btn {
		align-self: flex-start;
	}
</style>
