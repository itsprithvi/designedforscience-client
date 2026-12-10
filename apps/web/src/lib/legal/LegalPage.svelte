<script lang="ts">
	/* Frame for the policy pages: title, English-only note, and the text. */
	import type { Snippet } from 'svelte';
	import { m } from '#lib/i18n/messages.ts';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<svelte:head>
	<title>{title} · {m.brand()}</title>
</svelte:head>

<article lang="en" dir="ltr">
	<h1>{title}</h1>
	<p class="note">{m.legal_english()}</p>
	{@render children()}
</article>

<style>
	article {
		max-width: 760px;
		margin: 24px auto 40px;
		padding: 24px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		line-height: 1.7;
	}
	h1 {
		margin-top: 0;
	}
	.note {
		color: var(--muted);
		font-size: 12px;
	}
	article :global(h2) {
		font-size: 16px;
		margin-top: 22px;
	}
</style>
