<script lang="ts">
	import type { Step } from '@dfs/content';
	import { richText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';

	let {
		current,
		step,
		english = false
	}: {
		current: Step;
		step: number;
		/** This step's explanation has no translation yet: it shows in English. */
		english?: boolean;
	} = $props();

	// A question step plays through: the question with its answer (the
	// questions are asked in the quizzes), then the explanation.
	const answer = $derived(
		current.predict
			? {
					question: current.predict.question,
					text: current.predict.choices.find((c) => c.correct)?.text ?? '',
					explain: current.predict.explain
				}
			: current.interact?.kind === 'input'
				? {
						question: current.interact.prompt,
						text: String(current.interact.answer),
						explain: undefined
					}
				: undefined
	);

	/** The heading of a callout box, by its kind. */
	const calloutLabel: Record<string, () => string> = {
		insight: m.callout_key_idea,
		concept: m.callout_key_idea,
		tip: m.callout_tip,
		warn: m.callout_warn,
		next: m.callout_next
	};

	// Untranslated explanations are marked English, so they read left to right.
	const textLang = $derived(english ? 'en' : undefined);
	const textDir = $derived(english ? 'ltr' : undefined);
</script>

<div class="caption">
	{#if english && step === 1}
		<p class="note">{m.explanations_english()}</p>
	{/if}
	{#each current.body as para, i (i)}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<div class="para" lang={textLang} dir={textDir}>{@html richText(para)}</div>
	{/each}

	{#if answer}
		<div class="qa" lang={textLang} dir={textDir}>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<div class="qa__q">{@html richText(answer.question)}</div>
			<div class="qa__a">
				<span class="qa__label">{m.answer_label()}</span>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				<span class="math-ltr">{@html richText(answer.text)}</span>
			</div>
			{#if answer.explain}
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				<div class="qa__explain">{@html richText(answer.explain)}</div>
			{/if}
		</div>
	{/if}

	{#if current.revealBody}
		{#each current.revealBody as para, i (i)}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<div class="para reveal" lang={textLang} dir={textDir}>{@html richText(para)}</div>
		{/each}
	{/if}

	{#if current.callout}
		<div class="callout callout--{current.callout.kind}">
			<div class="callout__head">
				<span class="callout__icon" aria-hidden="true">
					{current.callout.kind === 'warn' ? '!' : current.callout.kind === 'tip' ? '✓' : '✦'}
				</span>
				{calloutLabel[current.callout.kind]?.() ?? ''}
			</div>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<div lang={textLang} dir={textDir}>{@html richText(current.callout.text)}</div>
		</div>
	{/if}

	{#if current.changes?.length}
		<div class="changes">
			<div class="changes__head">{m.what_changed()}</div>
			{#each current.changes as c, i (i)}
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				<div class="change" class:add={c.startsWith('+')}>{@html richText(c)}</div>
			{/each}
		</div>
	{/if}

	<div class="keys">{m.keys_hint()}</div>
</div>

<style>
	/* A question with its answer, shown as part of the explanation. */
	.qa {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 10px 12px;
		background: var(--card);
		border: 1.3px solid var(--line);
		border-inline-start: 4px solid var(--brand);
		border-radius: var(--radius-sm);
	}
	.qa__q {
		font-weight: 600;
	}
	.qa__a {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		align-items: baseline;
		color: var(--tone-result);
		font-weight: 700;
	}
	.qa__label {
		color: var(--muted);
		font-size: 12px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
	.qa__explain {
		color: var(--ink-2);
		font-size: 14px;
	}
	.note {
		margin: 0;
		padding: 6px 10px;
		border: 1.3px dashed var(--line-strong);
		border-radius: var(--radius-sm);
		color: var(--muted);
		font-size: 12px;
	}
	.caption {
		max-width: 72ch;
		margin-inline: auto;
		font-size: 16px;
		line-height: 1.6;
	}
	.para {
		margin-bottom: 10px;
	}
	.para.reveal {
		animation: fade-in 0.4s ease;
	}
	@keyframes fade-in {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
	}
	/* A tinted box with a labelled heading: key idea (violet), tip (green),
	   watch out (red), coming up (the course colour). */
	.callout {
		--c: #7c3aed;
		margin: 16px 0;
		padding: 14px 16px;
		background: color-mix(in srgb, var(--c) 8%, var(--sheet));
		border: 1px solid color-mix(in srgb, var(--c) 18%, transparent);
		border-inline-start: 4px solid var(--c);
		border-radius: 14px;
	}
	.callout--tip {
		--c: #059669;
	}
	.callout--warn {
		--c: #e11d48;
	}
	.callout--next {
		--c: var(--brand);
	}
	:global([data-theme='dark']) .callout {
		--c: #a78bfa;
	}
	:global([data-theme='dark']) .callout--tip {
		--c: #34d399;
	}
	:global([data-theme='dark']) .callout--warn {
		--c: #fb7185;
	}
	:global([data-theme='dark']) .callout--next {
		--c: var(--brand);
	}
	.callout__head {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 6px;
		color: var(--c);
		font-size: 12px;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}
	.callout__icon {
		display: grid;
		place-items: center;
		width: 22px;
		height: 22px;
		color: #fff;
		font-size: 12px;
		background: var(--c);
		border-radius: 7px;
	}
	.changes {
		margin: 12px 0;
		font-size: 12px;
	}
	.changes__head {
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		font-size: 10px;
		color: var(--muted);
		margin-bottom: 4px;
	}
	.change {
		color: var(--blue-ink);
	}
	.change.add {
		color: var(--tone-result);
	}
	@media (max-width: 860px) {
		.keys {
			display: none;
		}
	}
	.keys {
		margin-top: 10px;
		text-align: center;
		color: var(--muted-2);
		font-size: 11px;
	}
</style>
