<script lang="ts">
	/*
	 * A module's big quiz: questions from every lesson in the module, spread
	 * evenly (one from each lesson, then a second, …), up to MAX. A lesson's
	 * own quiz questions come first. Lessons are fetched in the browser.
	 * Like every quiz, it asks to sign in first (gate.svelte.ts).
	 */
	import { quizOf, type QuizQuestion } from '@dfs/content';
	import { richText } from '@dfs/kit-math-2d';
	import { courses } from '#lib/courses.ts';
	import { gate } from '#lib/account/gate.svelte.ts';
	import { openSignIn } from '#lib/account/signin.svelte.ts';
	import SupportNudge from '#lib/support/SupportNudge.svelte';
	import { m } from '#lib/i18n/messages.ts';
	import { tr } from '#lib/i18n/content.ts';
	import { routes } from '#lib/routes.ts';
	import QuizRunner from '#lib/quiz/QuizRunner.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const MAX = 15;
	const module = $derived(tr().module(data.subject.id, data.module));

	let state = $state<{ key: string; questions: QuizQuestion[] } | null>(null);
	const access = $derived(gate(false));

	$effect(() => {
		const site = data.site;
		const lessons = data.module.lessons;
		const key = `${site}/${data.module.id}`;
		let live = true;
		void Promise.all(
			lessons.map((l) =>
				courses[site].loadLesson(l.id).then(
					(full) => full,
					() => null
				)
			)
		).then((loaded) => {
			if (!live) return;
			const pools = loaded
				.filter((l) => l !== null)
				.map((l) => {
					const all = quizOf(tr().lesson(l));
					const own = all.slice(all.length - l.quiz.length);
					return [...own, ...all.slice(0, all.length - l.quiz.length)];
				});
			const questions: QuizQuestion[] = [];
			for (let round = 0; questions.length < MAX; round++) {
				const picked = pools.filter((p) => p[round]).map((p) => p[round]);
				if (!picked.length) break;
				questions.push(...picked.slice(0, MAX - questions.length));
			}
			state = { key, questions };
		});
		return () => {
			live = false;
		};
	});

	const ready = $derived(state?.key === `${data.site}/${data.module.id}` ? state : null);
	const nextHref = $derived(
		data.nextModule?.lessons[0]
			? routes.lesson(data.site, data.nextModule.id, data.nextModule.lessons[0].id)
			: routes.course(data.site)
	);
</script>

<svelte:head>
	<title>{m.module_quiz()} · {module.title}</title>
	<meta name="description" content={m.module_quiz_lead()} />
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
	<header>
		<a class="crumb" href="{routes.course(data.site)}#{data.subject.id}-{data.module.id}">
			← {module.num}. <!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html richText(module.title)}
		</a>
		<h1>{m.module_quiz()}</h1>
		<p>{m.module_quiz_lead()}</p>
	</header>
	{#if access === 'sign-in'}
		<div class="gate">
			<h2>{m.gate_title()}</h2>
			<p>{m.gate_quiz_body()}</p>
			<button class="btn btn--primary" onclick={openSignIn}>{m.gate_button()}</button>
		</div>
	{:else if access === 'open' && ready}
		<QuizRunner questions={ready.questions}>
			{#snippet finish()}
				<a class="btn btn--primary" href={nextHref}>
					{m.up_next()} <span class="arrow" aria-hidden="true">→</span>
				</a>
			{/snippet}
		</QuizRunner>
		<SupportNudge />
	{:else}
		<p class="note">{m.gate_checking()}</p>
	{/if}
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: 18px;
		max-width: 720px;
		margin: 16px auto 40px;
	}
	header {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.crumb {
		color: var(--muted);
		font-size: 13px;
		text-decoration: none;
	}
	.crumb:hover {
		color: var(--ink);
	}
	h1 {
		margin: 0;
		font-size: clamp(24px, 4vw, 32px);
	}
	header p {
		margin: 0;
		color: var(--muted);
	}
	.note {
		font-size: 13px;
	}
	.gate {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		padding: 36px 18px;
		text-align: center;
		border: 1px dashed var(--line-strong);
		border-radius: var(--radius);
		background: var(--paper-2);
	}
	.gate h2 {
		margin: 0;
		font-size: 20px;
	}
	.gate p {
		margin: 0;
		max-width: 48ch;
	}
</style>
