<script lang="ts">
	/* A lesson's small quiz: the questions its steps used to ask, plus its own quiz questions. */
	import { plainText, richText } from '@dfs/kit-math-2d';
	import { quizOf } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import { tr } from '#lib/i18n/content.ts';
	import { routes } from '#lib/routes.ts';
	import { nextHref } from '#lib/player/place.ts';
	import SignInGate from '#lib/account/SignInGate.svelte';
	import SupportNudge from '#lib/support/SupportNudge.svelte';
	import { gate } from '#lib/account/gate.svelte.ts';
	import QuizRunner from '#lib/quiz/QuizRunner.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const subject = $derived(tr().subject(data.subject));
	const module = $derived(
		subject.modules.find((mod) => mod.id === data.module.id) ?? tr().module(subject.id, data.module)
	);
	const meta = $derived(tr().lesson(data.meta));
	const questions = $derived(quizOf(tr().lesson(data.lesson)));
	// Quizzes keep a score, so they ask to sign in (unless the lesson is open to all).
	const access = $derived(gate(data.meta.open));
	const lessonHref = $derived(routes.lesson(data.site, data.module.id, data.meta.id));
	const nextLabel = $derived(data.next.kind === 'module-quiz' ? m.module_quiz() : m.up_next());
	const place = $derived({ kind: 'course' as const, subject, module });
</script>

<svelte:head>
	<title>{m.quiz_title()} · {plainText(meta.title)}</title>
	<meta name="description" content={m.quiz_lead()} />
	<meta name="robots" content="noindex" />
</svelte:head>

{#if access === 'open'}
	<div class="page">
		<header>
			<a class="crumb" href={lessonHref}>
				← <!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html richText(meta.title)}
			</a>
			<h1>{m.quiz_title()}</h1>
			<p>{m.quiz_lead()}</p>
		</header>
		<QuizRunner {questions}>
			{#snippet finish()}
				<a class="btn" href={lessonHref}>{m.quiz_back()}</a>
				<a class="btn btn--primary" href={nextHref(data.next)}>
					{nextLabel} <span class="arrow" aria-hidden="true">→</span>
				</a>
			{/snippet}
		</QuizRunner>
		<SupportNudge />
	</div>
{:else}
	<SignInGate
		{place}
		lesson={meta}
		stepCount={data.meta.stepCount}
		checking={access === 'checking'}
		body={m.gate_quiz_body()}
		back={lessonHref}
	/>
{/if}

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
</style>
