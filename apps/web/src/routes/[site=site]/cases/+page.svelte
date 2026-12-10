<script lang="ts">
	/*
	 * Case studies gallery: a category menu on the left (tabs on phones) and
	 * the cases as picture cards. ?cat=<id> (or #<id>) opens one category.
	 */
	import { onMount } from 'svelte';
	import { course } from '#lib/courses.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { tr } from '#lib/i18n/content.ts';
	import { siteText } from '#lib/i18n/site-text.ts';
	import CaseCard from '#lib/catalog/CaseCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const text = $derived(siteText(data.site));

	// Derived, so moving from one course's gallery to another's updates it.
	const categories = $derived(
		course()
			.caseCategories()
			.map((c) => ({ ...tr().category(c), cases: course().casesIn(c.id) }))
			.filter((c) => c.cases.length > 0)
	);
	const total = $derived(categories.reduce((n, c) => n + c.cases.length, 0));

	/** '' shows every category. */
	let selected = $state('');
	const shown = $derived(selected ? categories.filter((c) => c.id === selected) : categories);

	function pick(e: MouseEvent, id: string) {
		e.preventDefault();
		selected = id;
		history.replaceState(history.state, '', id ? `#${id}` : location.pathname);
	}

	onMount(() => {
		const id = location.hash.slice(1);
		if (categories.some((c) => c.id === id)) selected = id;
	});
</script>

<svelte:head>
	<title>{m.cases_nav()} · {text.brand()}</title>
	<meta name="description" content={text.casesTagline()} />
</svelte:head>

<section class="hero">
	<h1>{text.casesTitle()}</h1>
	<p>{text.casesTagline()}</p>
</section>

<div class="layout">
	<nav class="menu" aria-label={m.cases_nav()}>
		<ul>
			<li>
				<a
					href="#all"
					class:active={selected === ''}
					aria-current={selected === '' ? 'true' : undefined}
					onclick={(e) => pick(e, '')}
				>
					<span class="name">{m.cases_all()}</span>
					<span class="count">{total}</span>
				</a>
			</li>
			{#each categories as cat (cat.id)}
				<li>
					<a
						href="#{cat.id}"
						class:active={selected === cat.id}
						aria-current={selected === cat.id ? 'true' : undefined}
						onclick={(e) => pick(e, cat.id)}
					>
						<span class="name">{cat.title}</span>
						<span class="count">{cat.cases.length}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="main" id="all">
		{#each shown as cat (cat.id)}
			<section class="cat" id={cat.id} aria-labelledby="cat-{cat.id}">
				<header>
					<h2 id="cat-{cat.id}">{cat.title}</h2>
					<p>{cat.summary}</p>
				</header>
				<ul class="grid">
					{#each cat.cases as c (c.lesson.id)}
						<li><CaseCard caseStudy={c} /></li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</div>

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
	.layout {
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr);
		align-items: start;
		gap: 22px;
		max-width: 1240px;
		margin: 0 auto 32px;
	}
	.menu {
		position: sticky;
		top: 76px;
		padding: 12px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	.menu ul {
		display: flex;
		flex-direction: column;
		gap: 4px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.menu a {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 10px;
		border: 1.5px solid transparent;
		border-radius: var(--radius-sm);
		text-decoration: none;
	}
	.menu a:hover {
		background: var(--card);
	}
	.menu a.active {
		background: var(--card);
		border-color: var(--brand);
		border-inline-start: 5px solid var(--brand);
		box-shadow: var(--pop-shadow);
		font-weight: 700;
	}
	.name {
		flex: 1;
	}
	.count {
		color: var(--muted);
		font-size: 12px;
	}
	.main {
		display: flex;
		flex-direction: column;
		gap: 28px;
		min-width: 0;
	}
	.cat header {
		margin-bottom: 12px;
	}
	.cat h2 {
		margin: 0;
		font-size: 22px;
	}
	.cat header p {
		margin: 4px 0 0;
		color: var(--muted);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
		gap: 16px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	@media (max-width: 860px) {
		.layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 14px;
		}
		.menu {
			position: static;
			padding: 8px;
		}
		.menu ul {
			flex-direction: row;
			flex-wrap: wrap;
		}
		.menu a {
			padding: 6px 10px;
			border-color: var(--line);
		}
		.menu a.active {
			border-inline-start-width: 1.5px;
		}
	}
</style>
