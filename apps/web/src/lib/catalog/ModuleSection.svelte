<script lang="ts">
	import type { ModuleMeta } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
	import LessonCard from './LessonCard.svelte';

	let { subjectId, module }: { subjectId: string; module: ModuleMeta } = $props();
</script>

<section class="module" id="{subjectId}-{module.id}" style:--mod={`var(--mod-${module.color})`}>
	<header class="module__head">
		<span class="module__num">{module.num}.</span>
		<h4>{module.title}</h4>
		<span class="module__count">
			{(module.lessons.length === 1 ? m.lessons_count_one : m.lessons_count)({
				count: module.lessons.length
			})}
		</span>
		<!-- A course's one subject has the course's id, which is also its site. -->
		<a class="module__quiz" href={routes.moduleQuiz(subjectId, module.id)}>✎ {m.module_quiz()}</a>
	</header>
	<ul class="lessons">
		{#each module.lessons as lesson (lesson.id)}
			<li><LessonCard {subjectId} moduleId={module.id} {lesson} /></li>
		{/each}
	</ul>
</section>

<style>
	.module__quiz {
		padding: 3px 10px;
		border: 1.3px solid var(--line-strong);
		border-radius: 999px;
		color: var(--ink);
		font-size: 12px;
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;
	}
	.module__quiz:hover {
		border-color: var(--line-strong);
	}
	.module {
		scroll-margin-top: 84px;
		padding: 18px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	.module__head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 6px 10px;
		margin-bottom: 14px;
	}
	.module__head h4 {
		min-width: 0;
		margin: 0;
		overflow-wrap: anywhere;
		font-size: 18px;
	}
	.module__num {
		padding: 2px 8px;
		border-radius: 6px;
		background: var(--mod);
		font-weight: 700;
	}
	.module__count {
		margin-inline-start: auto;
		color: var(--muted);
		font-size: 12px;
	}
	.lessons {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: 14px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
</style>
