<script lang="ts">
	/*
	 * Designed for Science's home: a hero (headline, two calls to action, the
	 * numbers, and the five courses drawn as blocks), today's "Why?" (open to
	 * all, made to be shared), the five courses as cards, each in its own
	 * colours, and a kind ask for support (everything is free).
	 */
	import { onMount } from 'svelte';
	import { courses } from '#lib/courses.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { siteText } from '#lib/i18n/site-text.ts';
	import { routes } from '#lib/routes.ts';
	import { SITES } from '#lib/site.ts';
	import { progressOf } from '#lib/state/progress.svelte.ts';
	import { today, whyOn } from '#lib/why.ts';
	import SubjectIcon from '#lib/layout/SubjectIcon.svelte';
	import DailyWhy from '#lib/why/DailyWhy.svelte';
	import HeroArt from '#lib/home/HeroArt.svelte';

	const cards = SITES.map((site) => ({
		site,
		lessons: courses[site].allLessons().length,
		cases: courses[site].allCases().length
	}));
	const lessonCount = cards.reduce((n, c) => n + c.lessons, 0);
	const stepCount = SITES.reduce(
		(n, s) => n + courses[s].allLessons().reduce((k, r) => k + r.lesson.stepCount, 0),
		0
	);
	const fmt = (n: number) => n.toLocaleString('en-IN');

	// Progress and today's date are read in the browser, once mounted.
	let mounted = $state(false);
	let day = $state(today());
	onMount(() => {
		mounted = true;
		day = today();
	});
	const done = $derived(
		mounted
			? SITES.reduce(
					(n, s) =>
						n + courses[s].allLessons().filter((r) => progressOf(s).isDone(r.lesson.id)).length,
					0
				)
			: 0
	);
	const todays = $derived(whyOn(day));
	const whyHref = $derived(routes.story(todays.site, todays.meta));
</script>

<svelte:head>
	<title>{m.brand()}</title>
	<meta name="description" content={m.tagline()} />
</svelte:head>

<section class="hero">
	<div class="hero__text">
		<span class="badge"><span class="dot" aria-hidden="true"></span>{m.hero_badge()}</span>
		<!-- Our own string: the emphasised words wear the gradient. -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<h1>{@html m.hero_title()}</h1>
		<p class="lead">{m.hero_lead()}</p>
		<div class="actions">
			<a class="btn btn--primary btn--lg" href="#subjects">
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
				{m.start_learning()}
			</a>
			<a class="btn btn--warm btn--lg" href={whyHref}>
				<span aria-hidden="true">?</span>
				{m.why_today()}
			</a>
		</div>
		<ul class="stats">
			<li><b>{SITES.length}</b><span>{m.stat_subjects()}</span></li>
			<li><b>{fmt(lessonCount)}</b><span>{m.stat_lessons()}</span></li>
			<li><b>{fmt(stepCount)}</b><span>{m.stat_steps()}</span></li>
			<li><b>{done}/{fmt(lessonCount)}</b><span>{m.stat_done()}</span></li>
		</ul>
	</div>
	<div class="hero__art">
		<HeroArt />
	</div>
</section>

<DailyWhy />

<section class="pick" id="subjects">
	<h2>{m.pick_subject()}</h2>
	<p>{m.pick_subject_lead({ subjects: SITES.length, lessons: fmt(lessonCount) })}</p>
</section>

<section class="courses" aria-label={m.subjects_label()}>
	{#each cards as c (c.site)}
		<a class="course tint tint--{c.site}" href={routes.course(c.site)}>
			<span class="course__icon"><SubjectIcon site={c.site} size={24} /></span>
			<span class="course__name">{siteText(c.site).subject()}</span>
			<span class="course__tagline">{siteText(c.site).tagline()}</span>
			<span class="course__meta">
				{m.lessons_count({ count: c.lessons })} · {m.cases_nav()}: {c.cases}
			</span>
			<span class="course__go">
				{m.nav_learn()} <span class="arrow" aria-hidden="true">→</span>
			</span>
		</a>
	{/each}
</section>

<section class="member">
	<span class="cup" aria-hidden="true">☕</span>
	<div>
		<h2>{m.free_title()}</h2>
		<p>{m.free_lead()}</p>
	</div>
	<a class="btn btn--warm" href={routes.support()}>{m.support()}</a>
</section>

<style>
	/* ── Hero ─────────────────────────────────────────────── */
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
		align-items: center;
		gap: 48px;
		max-width: 1200px;
		margin: 28px auto 56px;
		padding-inline: 12px;
	}
	.hero__text {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 22px;
	}
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 6px 14px;
		color: var(--brand);
		font-size: 13px;
		font-weight: 700;
		background: color-mix(in srgb, var(--grad-from) 10%, var(--sheet));
		border: 1px solid color-mix(in srgb, var(--grad-from) 22%, transparent);
		border-radius: 999px;
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--grad);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--grad-from) 18%, transparent);
	}
	h1 {
		margin: 0;
		font-size: clamp(38px, 5.6vw, 68px);
		font-weight: 800;
		line-height: 1.04;
		letter-spacing: -0.035em;
	}
	h1 :global(em) {
		font-style: normal;
		background: var(--grad);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.lead {
		max-width: 56ch;
		margin: 0;
		color: var(--muted);
		font-size: 18px;
		line-height: 1.65;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}
	.actions svg {
		width: 16px;
		height: 16px;
		fill: currentColor;
	}
	.stats {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 12px;
		width: 100%;
		max-width: 620px;
		margin: 8px 0 0;
		padding: 0;
		list-style: none;
	}
	.stats li {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
		padding: 16px 8px;
		text-align: center;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	.stats b {
		font-size: 26px;
		font-weight: 800;
		letter-spacing: -0.02em;
		font-variant-numeric: tabular-nums;
	}
	.stats span {
		color: var(--muted);
		font-size: 13px;
	}
	.hero__art {
		padding: 28px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-lg);
		box-shadow: var(--lift-shadow);
	}

	/* ── Subjects ─────────────────────────────────────────── */
	.pick {
		max-width: 760px;
		margin: 24px auto 26px;
		text-align: center;
		scroll-margin-top: 90px;
	}
	.pick h2 {
		margin: 0 0 8px;
		font-size: clamp(26px, 3.4vw, 36px);
		font-weight: 800;
		letter-spacing: -0.025em;
	}
	.pick p {
		margin: 0;
		color: var(--muted);
		font-size: 16px;
	}
	/* Five in a row on wide screens; a shorter last row stays centred. */
	.courses {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 20px;
		max-width: 1200px;
		margin: 0 auto 48px;
	}
	/* Each course's colours, for its card and the daily "Why?". */
	:global(.tint) {
		--soft: #dbe8ff;
		--strong: #1d4ed8;
	}
	:global(.tint--physics) {
		--soft: #ffe4cc;
		--strong: #c2410c;
	}
	:global(.tint--chemistry) {
		--soft: #d3f5e6;
		--strong: #047857;
	}
	:global(.tint--botany) {
		--soft: #e6f6c9;
		--strong: #3f6212;
	}
	:global(.tint--zoology) {
		--soft: #ffdbe3;
		--strong: #be123c;
	}
	:global([data-theme='dark'] .tint) {
		--soft: #1f3a5c;
		--strong: #8fc2ff;
	}
	:global([data-theme='dark'] .tint--physics) {
		--soft: #4d3a24;
		--strong: #ffa463;
	}
	:global([data-theme='dark'] .tint--chemistry) {
		--soft: #1f4434;
		--strong: #5fd39a;
	}
	:global([data-theme='dark'] .tint--botany) {
		--soft: #3b4b26;
		--strong: #bfed82;
	}
	:global([data-theme='dark'] .tint--zoology) {
		--soft: #4d2c23;
		--strong: #f2947d;
	}
	.course {
		flex: 1 1 200px;
		max-width: 228px;
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 24px;
		color: var(--ink);
		text-decoration: none;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease,
			border-color 0.2s ease;
	}
	.course:hover {
		transform: translateY(-4px);
		border-color: color-mix(in srgb, var(--strong) 35%, transparent);
		box-shadow: var(--lift-shadow);
	}
	.course__icon {
		display: grid;
		place-items: center;
		width: 52px;
		height: 52px;
		margin-bottom: 6px;
		color: var(--strong);
		background: var(--soft);
		border-radius: 14px;
	}
	.course__name {
		font-size: 21px;
		font-weight: 800;
		letter-spacing: -0.015em;
	}
	.course__tagline {
		color: var(--muted);
		line-height: 1.55;
	}
	.course__meta {
		color: var(--muted-2);
		font-size: 13px;
	}
	.course__go {
		margin-top: auto;
		padding-top: 6px;
		color: var(--strong);
		font-weight: 700;
	}

	/* ── Support ──────────────────────────────────────────── */
	.member {
		display: flex;
		align-items: center;
		gap: 20px;
		max-width: 880px;
		margin: 0 auto 48px;
		padding: 24px 28px;
		background: linear-gradient(135deg, rgb(245 158 11 / 0.1), rgb(244 63 94 / 0.1)), var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
	}
	.cup {
		font-size: 36px;
	}
	.member div {
		flex: 1;
	}
	.member h2 {
		margin: 0 0 4px;
		font-size: 20px;
		font-weight: 800;
	}
	.member p {
		margin: 0;
		color: var(--muted);
	}

	/* ── Narrower screens ─────────────────────────────────── */
	@media (max-width: 960px) {
		.hero {
			grid-template-columns: 1fr;
			gap: 32px;
			margin-top: 12px;
		}
		.hero__art {
			max-width: 560px;
			width: 100%;
			justify-self: center;
			padding: 16px;
		}
	}
	@media (max-width: 560px) {
		.course {
			max-width: none;
		}
		.stats {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.actions .btn {
			flex: 1 1 100%;
		}
		.lead {
			font-size: 16px;
		}
		.member {
			flex-direction: column;
			text-align: center;
		}
	}
</style>
