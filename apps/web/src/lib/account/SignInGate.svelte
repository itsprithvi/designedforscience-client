<script lang="ts">
	/*
	 * Shown instead of a lesson step or quiz the learner may only open once
	 * signed in (see gate.svelte.ts). Everything is free; signing in keeps
	 * their place and progress. After signing in, the page they were on
	 * simply carries on (the gate re-checks reactively).
	 */
	import type { Lesson } from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import LessonHeader from '#lib/player/LessonHeader.svelte';
	import type { Place } from '#lib/player/place.ts';
	import { openSignIn } from './signin.svelte.ts';

	let {
		place,
		lesson,
		stepCount,
		checking,
		body = m.gate_body(),
		back
	}: {
		place: Place;
		lesson: Pick<Lesson, 'title' | 'summary' | 'minutes' | 'level'>;
		stepCount: number;
		/** Still asking the server who is signed in. */
		checking: boolean;
		body?: string;
		/** Where "Back" goes (the last open step), if anywhere. */
		back?: string;
	} = $props();
</script>

<div class="gate">
	<section class="card">
		<LessonHeader {place} {lesson} {stepCount} />
		<div class="panel" aria-live="polite">
			{#if checking}
				<p class="muted">{m.gate_checking()}</p>
			{:else}
				<div class="icon" aria-hidden="true">🔖</div>
				<h2>{m.gate_title()}</h2>
				<p>{body}</p>
				<button class="btn btn--primary" onclick={openSignIn}>{m.gate_button()}</button>
				{#if back}
					<!-- `back` comes from routes.*, already resolved by the page. -->
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a class="small" href={back}>← {m.back()}</a>
				{/if}
				<p class="small">{m.signin_note()}</p>
			{/if}
		</div>
	</section>
</div>

<style>
	.gate {
		max-width: 860px;
		margin: 0 auto;
	}
	.card {
		display: flex;
		flex-direction: column;
		gap: 18px;
		padding: 18px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	.panel {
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
	.icon {
		font-size: 34px;
	}
	h2 {
		margin: 0;
		font-size: 20px;
	}
	p {
		margin: 0;
		max-width: 48ch;
	}
	.muted {
		color: var(--muted);
	}
	.small {
		color: var(--muted);
		font-size: 12px;
	}
</style>
