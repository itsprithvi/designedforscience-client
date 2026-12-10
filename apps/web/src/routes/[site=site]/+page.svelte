<script lang="ts">
	/* A course's home: its layers, modules and lessons. */
	import { course } from '#lib/courses.ts';
	import { tr } from '#lib/i18n/content.ts';
	import { siteText } from '#lib/i18n/site-text.ts';
	import SubjectSection from '#lib/catalog/SubjectSection.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const text = $derived(siteText(data.site));
</script>

<svelte:head>
	<title>{text.brand()}</title>
	<meta name="description" content={text.tagline()} />
</svelte:head>

<section class="hero">
	<h1>{text.brand()}</h1>
	<p>{text.tagline()}</p>
</section>

{#each course().subjects as subject (subject.id)}
	<SubjectSection subject={tr().subject(subject)} />
{/each}

<style>
	.hero {
		max-width: 760px;
		margin: 24px auto 28px;
		text-align: center;
	}
	.hero h1 {
		font-size: clamp(28px, 5vw, 44px);
		margin: 0 0 8px;
	}
	.hero p {
		color: var(--muted);
		margin: 0;
	}
</style>
