<script lang="ts">
	/*
	 * "Big ideas, simplified": famous laws, theories and theorems that most
	 * people get a little wrong, each a short animated lesson (a case study in
	 * the "ideas" category). Open to everyone.
	 */
	import { course } from '#lib/courses.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { siteText } from '#lib/i18n/site-text.ts';
	import CaseCard from '#lib/catalog/CaseCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const text = $derived(siteText(data.site));
	const ideas = $derived(course().allIdeas());
</script>

<svelte:head>
	<title>{m.ideas_title()} · {text.brand()}</title>
	<meta name="description" content={m.ideas_lead()} />
</svelte:head>

<section class="hero">
	<span class="badge" aria-hidden="true">✦ {m.ideas_nav()}</span>
	<!-- Our own string: the emphasised word wears the gradient. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	<h1>{@html m.ideas_title_html()}</h1>
	<p>{m.ideas_lead()}</p>
</section>

{#if ideas.length}
	<ul class="grid">
		{#each ideas as c (c.lesson.id)}
			<li><CaseCard caseStudy={c} /></li>
		{/each}
	</ul>
{:else}
	<p class="soon">{m.ideas_soon()}</p>
{/if}

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		max-width: 760px;
		margin: 28px auto 32px;
		text-align: center;
	}
	.badge {
		padding: 5px 14px;
		color: var(--brand);
		font-size: 13px;
		font-weight: 700;
		background: color-mix(in srgb, var(--grad-from) 10%, var(--sheet));
		border: 1px solid color-mix(in srgb, var(--grad-from) 22%, transparent);
		border-radius: 999px;
	}
	h1 {
		margin: 0;
		font-size: clamp(30px, 5vw, 52px);
		font-weight: 800;
		line-height: 1.08;
		letter-spacing: -0.03em;
	}
	h1 :global(em) {
		font-style: normal;
		background: var(--grad);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.hero p {
		margin: 0;
		color: var(--muted);
		font-size: 17px;
		line-height: 1.6;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 20px;
		max-width: 1240px;
		margin: 0 auto 40px;
		padding: 0;
		list-style: none;
	}
	.soon {
		color: var(--muted);
		text-align: center;
	}
</style>
