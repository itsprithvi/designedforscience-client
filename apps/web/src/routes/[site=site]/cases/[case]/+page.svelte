<script lang="ts">
	/* A case study: open to everyone, no sign-in (it is also the daily "Why?"). */
	import { plainText } from '@dfs/kit-math-2d';
	import { tr } from '#lib/i18n/content.ts';
	import { ORIGIN } from '#lib/site.ts';
	import { useStep } from '#lib/player/step.svelte.ts';
	import LessonPlayer from '#lib/player/LessonPlayer.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const meta = $derived(tr().lesson(data.meta));
	const lesson = $derived(tr().lesson(data.lesson));
	const step = useStep(() => data.lesson.steps.length);
	const next = $derived(
		data.next && { ...data.next, title: tr().lessonTitle(data.next.id, data.next.title) }
	);
	const place = $derived({ kind: 'case' as const, site: data.site, caseStudy: data.caseStudy });
</script>

<svelte:head>
	<title>{plainText(`${meta.title} · ${lesson.steps[step.current - 1]?.title ?? ''}`)}</title>
	<meta name="description" content={plainText(meta.summary)} />
	<!-- What a link preview shows when someone shares this page. -->
	<meta property="og:type" content="article" />
	<meta property="og:title" content={plainText(data.meta.title)} />
	<meta property="og:description" content={plainText(data.meta.summary)} />
	<meta property="og:url" content="{ORIGIN}/{data.site}/cases/{data.meta.id}" />
	<meta name="twitter:card" content="summary" />
</svelte:head>

<LessonPlayer {place} {lesson} step={step.current} {next} />
