<script lang="ts">
	/*
	 * Support: everything is free, so this only asks, kindly. A UPI QR code
	 * (any amount), a button that opens a UPI app on phones, the UPI ID to
	 * copy, and optionally a Razorpay Payment Page. Settings: src/lib/support/support.ts.
	 * The payment card is always in English (money details read the same for
	 * everyone); the heading above it follows the chosen language.
	 */
	import { asset } from '$app/paths';
	import { m } from '#lib/i18n/messages.ts';
	import en from '#lib/i18n/messages/en.ts';
	import { routes } from '#lib/routes.ts';
	import { canSupport, support, upiLink } from '#lib/support/support.ts';

	let copied = $state(false);
	async function copyId() {
		try {
			await navigator.clipboard.writeText(support.upiId);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			// No clipboard (old browser, or not allowed): the ID is on screen to copy by hand.
		}
	}
</script>

<svelte:head>
	<title>{m.support()} · {m.brand()}</title>
	<meta name="description" content={m.support_lead()} />
</svelte:head>

<section class="hero">
	<div class="cup" aria-hidden="true">☕</div>
	<h1>{m.support_title()}</h1>
	<p>{m.support_lead()}</p>
</section>

<section class="card" lang="en" dir="ltr">
	{#if canSupport()}
		{#if support.upiId}
			<figure class="qr">
				<img
					src={asset(support.qr)}
					width="220"
					height="220"
					alt="UPI QR code for {support.upiId}"
				/>
				<figcaption>Scan with any UPI app: GPay, PhonePe, Paytm, BHIM…</figcaption>
			</figure>
			<!-- External (a UPI app): not a page of this site. -->
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a class="btn btn--primary phone-only" href={upiLink()}>Open a UPI app</a>
			<p class="hint">
				Or send it to our UPI ID:
				<button class="id" onclick={copyId}>
					{support.upiId}
					<span class="copy">{copied ? 'Copied!' : 'Copy'}</span>
				</button>
			</p>
		{/if}
		{#if support.paymentPage}
			<!-- External (UPI app, Razorpay, WhatsApp): not a page of this site. -->
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a class="btn btn--primary" href={support.paymentPage} target="_blank" rel="noopener">
				{en.support_card}
				<span class="arrow" aria-hidden="true">→</span>
			</a>
		{/if}
	{:else}
		<p class="soon">{en.support_soon}</p>
	{/if}
	<p class="note">{en.support_note}</p>
	<p class="note"><a href={routes.refunds()}>{en.support_final}</a></p>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		max-width: 640px;
		margin: 24px auto 20px;
		text-align: center;
	}
	.cup {
		font-size: 44px;
		animation: steam 2.4s ease-in-out infinite;
	}
	@keyframes steam {
		50% {
			transform: translateY(-4px) rotate(-4deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.cup {
			animation: none;
		}
	}
	.hero h1 {
		margin: 0;
		font-size: clamp(26px, 5vw, 40px);
	}
	.hero p {
		margin: 0;
		color: var(--muted);
	}
	.card {
		display: flex;
		flex-direction: column;
		gap: 16px;
		max-width: 560px;
		margin: 0 auto 32px;
		padding: 24px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--pop-shadow);
	}
	.qr {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		margin: 0;
	}
	.qr img {
		width: 220px;
		height: 220px;
		padding: 10px;
		background: #fff; /* a QR code needs a light background, in dark mode too */
		border: 1px solid var(--edge);
		border-radius: var(--radius);
	}
	.qr figcaption {
		color: var(--muted);
		font-size: 13px;
		text-align: center;
	}
	/* A UPI app opens only on phones; computers scan the QR code instead. */
	@media (hover: hover) and (pointer: fine) {
		.phone-only {
			display: none;
		}
	}
	.hint,
	.note,
	.soon {
		margin: 0;
		font-size: 13px;
		text-align: center;
	}
	.hint,
	.note {
		color: var(--muted);
	}
	.id {
		display: inline-flex;
		gap: 8px;
		margin-inline-start: 4px;
		padding: 2px 8px;
		color: var(--ink);
		font: inherit;
		font-weight: 700;
		background: var(--paper-2);
		border: 1px solid var(--edge);
		border-radius: 999px;
		cursor: pointer;
	}
	.copy {
		color: var(--muted);
		font-weight: 400;
	}
	.btn {
		align-self: center;
	}
</style>
