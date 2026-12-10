<script lang="ts">
	/*
	 * Shown for an address with no page (404) and for anything that breaks
	 * while a page loads. On the live site, Caddy serves build/404.html (the
	 * adapter's fallback) for unknown addresses, which renders this.
	 */
	import { page } from '$app/state';
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';

	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? m.not_found_title() : m.error_title()} · {m.brand()}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="error">
	<p class="code" aria-hidden="true">{page.status}</p>
	<h1>{missing ? m.not_found_title() : m.error_title()}</h1>
	<p class="body">{missing ? m.not_found_body() : m.error_body()}</p>
	<a class="btn btn--primary" href={routes.home()}>{m.back_home()}</a>
</section>

<style>
	.error {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		max-width: 560px;
		margin: 48px auto;
		padding-inline: 16px;
		text-align: center;
	}
	.code {
		margin: 0;
		color: var(--brand);
		font-size: clamp(56px, 14vw, 96px);
		font-weight: 700;
		line-height: 1;
	}
	h1 {
		margin: 0;
		font-size: clamp(24px, 5vw, 34px);
	}
	.body {
		margin: 0 0 8px;
		color: var(--muted);
	}
</style>
