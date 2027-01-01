<script lang="ts">
	import { plainText } from '@dfs/kit-math-2d';
	import { tr } from '#lib/i18n/content.ts';
	import { useStep } from '#lib/player/step.svelte.ts';
	import LessonPlayer from '#lib/player/LessonPlayer.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const subject = $derived(tr().subject(data.subject));
	const module = $derived(
		subject.modules.find((m) => m.id === data.module.id) ?? tr().module(subject.id, data.module)
	);
	const meta = $derived(tr().lesson(data.meta));
	const lesson = $derived(tr().lesson(data.lesson));
	const step = useStep(() => data.lesson.steps.length);
	const next = $derived(
		data.next && {
			...data.next,
			title:
				data.next.kind === 'course'
					? tr().lessonTitle(data.next.lesson, data.next.title)
					: data.next.title
		}
	);
	const place = $derived({ kind: 'course' as const, subject, module });
</script>

<svelte:head>
	<title>{plainText(`${meta.title} · ${lesson.steps[step.current - 1]?.title ?? ''}`)}</title>
	<meta name="description" content={plainText(meta.summary)} />
</svelte:head>

<LessonPlayer {place} {lesson} step={step.current} {next} />
