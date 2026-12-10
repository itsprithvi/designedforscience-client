<script lang="ts">
	/*
	 * A quiz, one question at a time: pick a choice or type a number, see at
	 * once whether it is right (and why), then the next question. At the end:
	 * the score, and Try again (score only; nothing is saved or required).
	 */
	import type { Snippet } from 'svelte';
	import type { QuizQuestion } from '@dfs/content';
	import { richText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';

	let {
		questions,
		finish
	}: {
		questions: QuizQuestion[];
		/** Links shown with the score (back to the lesson, what comes next). */
		finish?: Snippet;
	} = $props();

	let index = $state(0);
	/** One per answered question: was it right? */
	let results = $state<boolean[]>([]);
	/** The current question's answer, once given. */
	let picked = $state<number | null>(null);
	let typed = $state('');
	let answered = $state(false);
	let done = $state(false);
	/** Each Try again shuffles the choices differently. */
	let attempt = $state(0);

	/**
	 * The order the current question's choices are shown in. Shuffled, so the
	 * right answer's place gives nothing away; seeded by the question and the
	 * attempt, so the pre-built page and the browser agree.
	 */
	const order = $derived.by(() => {
		if (q?.kind !== 'choice') return [];
		let seed = attempt * 7919 + 17;
		for (const ch of q.question) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
		const random = () => {
			seed = (seed * 1664525 + 1013904223) >>> 0;
			return seed / 2 ** 32;
		};
		const idx = q.choices.map((_, i) => i);
		for (let i = idx.length - 1; i > 0; i--) {
			const j = Math.floor(random() * (i + 1));
			[idx[i], idx[j]] = [idx[j], idx[i]];
		}
		return idx;
	});

	const q = $derived(questions[index]);
	const score = $derived(results.filter(Boolean).length);
	const right = $derived(answered && results[index] === true);

	/** Currency symbols go before the number (₹36); other units after it (36 cm). */
	const prefix = (unit?: string) => Boolean(unit && /^[₹$€£¥]$/.test(unit));

	/** The right answer as text, for "The answer is …". */
	const answerText = $derived(
		!q
			? ''
			: q.kind === 'choice'
				? (q.choices.find((c) => c.correct)?.text ?? '')
				: prefix(q.unit)
					? `${q.unit}${q.answer}`
					: `${q.answer}${q.unit ? ` ${q.unit}` : ''}`
	);

	function choose(i: number) {
		if (answered || q?.kind !== 'choice') return;
		picked = i;
		answered = true;
		results[index] = Boolean(q.choices[i]?.correct);
	}

	function check(e: SubmitEvent) {
		e.preventDefault();
		if (answered || q?.kind !== 'number') return;
		const n = Number(typed.replace(/[\s,]/g, '').replace('−', '-'));
		if (typed.trim() === '' || Number.isNaN(n)) return;
		answered = true;
		results[index] = Math.abs(n - q.answer) <= q.tolerance;
	}

	function next() {
		if (index + 1 >= questions.length) {
			done = true;
			return;
		}
		index++;
		picked = null;
		typed = '';
		answered = false;
	}

	function retry() {
		index = 0;
		results = [];
		picked = null;
		typed = '';
		answered = false;
		done = false;
		attempt++;
	}
</script>

{#if !questions.length}
	<p class="empty">{m.quiz_empty()}</p>
{:else if done}
	<section class="score" aria-live="polite">
		<div class="score__big">{m.quiz_score({ score, total: questions.length })}</div>
		<div class="dots" aria-hidden="true">
			{#each results as r, i (i)}<span class="dot" class:dot--right={r}></span>{/each}
		</div>
		<div class="actions">
			<button class="btn" onclick={retry}>↻ {m.quiz_retry()}</button>
			{@render finish?.()}
		</div>
	</section>
{:else if q}
	<section class="question" aria-live="polite">
		<div class="progress">
			<span>{m.quiz_question_of({ n: index + 1, total: questions.length })}</span>
			<span class="dots" aria-hidden="true">
				{#each questions, i (i)}
					<span
						class="dot"
						class:dot--now={i === index}
						class:dot--right={results[i] === true}
						class:dot--wrong={results[i] === false}
					></span>
				{/each}
			</span>
		</div>
		<!-- Quiz text is authored in this repo and validated at build time. -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<h2 class="ask">{@html richText(q.question)}</h2>

		{#if q.kind === 'choice'}
			<div class="choices">
				{#each order as i, shown (i)}
					{@const c = q.choices[i]}
					<button
						class="choice"
						class:choice--right={answered && c.correct}
						class:choice--wrong={answered && picked === i && !c.correct}
						disabled={answered}
						onclick={() => choose(i)}
					>
						<span class="key">{String.fromCharCode(65 + shown)}</span>
						<!-- eslint-disable-next-line svelte/no-at-html-tags -->
						<span>{@html richText(c.text)}</span>
					</button>
				{/each}
			</div>
		{:else}
			<form class="number" onsubmit={check}>
				{#if prefix(q.unit)}<span class="unit">{q.unit}</span>{/if}
				<input
					class="control math-ltr"
					inputmode="decimal"
					autocomplete="off"
					placeholder={m.your_answer()}
					aria-label={m.your_answer()}
					bind:value={typed}
					disabled={answered}
				/>
				{#if q.unit && !prefix(q.unit)}<span class="unit">{q.unit}</span>{/if}
				<button class="btn btn--primary" disabled={answered}>{m.check()}</button>
			</form>
		{/if}

		{#if answered}
			<div class="feedback" class:feedback--right={right}>
				<strong>{right ? m.correct() : m.quiz_not_quite()}</strong>
				{#if !right}
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<span>{@html richText(m.answer_is({ answer: answerText }))}</span>
				{/if}
				{#if q.explain}
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<p>{@html richText(q.explain)}</p>
				{/if}
			</div>
			<button class="btn btn--primary next" onclick={next}>
				{index + 1 >= questions.length ? m.quiz_see_score() : m.quiz_next_question()}
				<span class="arrow" aria-hidden="true">→</span>
			</button>
		{/if}
	</section>
{/if}

<style>
	.question,
	.score {
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 20px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--pop-shadow);
	}
	.progress {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		align-items: center;
		justify-content: space-between;
		color: var(--muted);
		font-size: 13px;
	}
	.dots {
		display: flex;
		flex-wrap: wrap;
		gap: 5px;
	}
	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--line);
	}
	.dot--now {
		background: var(--brand);
	}
	.dot--right {
		background: var(--tone-result);
	}
	.dot--wrong {
		background: var(--tone-error);
	}
	.ask {
		margin: 0;
		font-size: 19px;
		line-height: 1.4;
	}
	.choices {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.choice {
		display: flex;
		gap: 10px;
		align-items: center;
		padding: 10px 12px;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--ink);
		font: inherit;
		text-align: start;
		cursor: pointer;
	}
	.choice:not(:disabled):hover {
		border-color: var(--line-strong);
	}
	.choice:disabled {
		cursor: default;
	}
	.choice--right {
		border-color: var(--tone-result);
		background: color-mix(in srgb, var(--tone-result) 14%, var(--card));
	}
	.choice--wrong {
		border-color: var(--tone-error);
		background: color-mix(in srgb, var(--tone-error) 12%, var(--card));
	}
	.key {
		flex: none;
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border: 1.3px solid var(--line-strong);
		border-radius: 6px;
		font-size: 13px;
		font-weight: 700;
	}
	.number {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		align-items: center;
	}
	.number .control {
		width: 180px;
		height: 40px;
		cursor: text;
	}
	.unit {
		color: var(--muted);
	}
	.feedback {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 10px 12px;
		border-inline-start: 4px solid var(--tone-error);
		border-radius: var(--radius-sm);
		background: var(--card);
	}
	.feedback--right {
		border-inline-start-color: var(--tone-result);
	}
	.feedback strong {
		color: var(--tone-error);
	}
	.feedback--right strong {
		color: var(--tone-result);
	}
	.feedback p {
		margin: 0;
		color: var(--ink-2);
		font-size: 14px;
	}
	.next {
		align-self: flex-end;
	}
	.score {
		align-items: center;
		text-align: center;
	}
	.score__big {
		font-size: 24px;
		font-weight: 700;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		justify-content: center;
	}
	.empty {
		color: var(--muted);
		text-align: center;
	}
</style>
