<script lang="ts">
	/*
	 * Today's "Why?" on the home page: one everyday mystery, open to all, with
	 * share buttons (WhatsApp, the phone's share sheet, copy link), and the
	 * last few days' questions below. The pre-built page shows the build
	 * day's question; the browser switches to today's on start.
	 */
	import { onMount } from 'svelte';
	import { richText, plainText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';
	import { lang } from '#lib/i18n/locale.svelte.ts';
	import { loadContentStrings, trFor } from '#lib/i18n/content.ts';
	import { siteText } from '#lib/i18n/site-text.ts';
	import { routes } from '#lib/routes.ts';
	import { ORIGIN } from '#lib/site.ts';
	import { earlier, today, whyOn, type Why } from '#lib/why.ts';

	const EARLIER = 6;

	let day = $state(today());
	onMount(() => {
		day = today();
	});

	const todays = $derived(whyOn(day));
	const before = $derived(earlier(day, EARLIER));

	// The questions' own courses' translations (the home page belongs to no course).
	let loadedFor = $state('');
	$effect(() => {
		const locale = lang.current;
		const sites = [...new Set([todays, ...before].map((w) => w.site))];
		void Promise.all(sites.map((s) => loadContentStrings(s, locale))).then(
			() => (loadedFor = `${locale}:${day}`)
		);
	});
	const text = (w: Why) => {
		void loadedFor;
		return trFor(w.site).lesson(w.meta.lesson);
	};

	const t = $derived(text(todays));
	const href = $derived(routes.story(todays.site, todays.meta));
	/** The full address, for sharing. */
	const url = $derived(
		`${ORIGIN}/${todays.site}/${todays.meta.category === 'ideas' ? 'ideas' : 'cases'}/${todays.meta.lesson.id}`
	);
	const shareText = $derived(`${plainText(t.title)}: ${url}`);

	let canShare = $state(false);
	onMount(() => (canShare = typeof navigator.share === 'function'));

	let copied = $state(false);
	async function copy() {
		try {
			await navigator.clipboard.writeText(url);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			// No clipboard access: the other buttons still work.
		}
	}
	function share() {
		navigator.share({ title: plainText(t.title), text: plainText(t.summary), url }).catch(() => {
			// Closed the share sheet: nothing to do.
		});
	}
</script>

<section class="why tint tint--{todays.site}" aria-labelledby="why-title">
	<div class="why__top">
		<span class="badge">{m.why_today()}</span>
		<span class="subject">{siteText(todays.site).subject()}</span>
	</div>
	<h2 id="why-title">
		<a {href}>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html richText(t.title)}
		</a>
	</h2>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	<p class="summary">{@html richText(t.summary)}</p>
	<div class="actions">
		<a class="btn btn--primary" {href}>
			{m.why_find_out({ minutes: todays.meta.lesson.minutes })}
			<span class="arrow" aria-hidden="true">→</span>
		</a>
		<!-- External (UPI app, Razorpay, WhatsApp): not a page of this site. -->
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a
			class="btn"
			href="https://wa.me/?text={encodeURIComponent(shareText)}"
			target="_blank"
			rel="noopener"
		>
			{m.share_whatsapp()}
		</a>
		{#if canShare}<button class="btn" onclick={share}>{m.share()}</button>{/if}
		<button class="btn" onclick={copy}>{copied ? m.share_copied() : m.share_copy()}</button>
	</div>
	<details class="earlier">
		<summary>{m.why_earlier()}</summary>
		<ul>
			{#each before as w (w.day)}
				<li>
					<a href={routes.story(w.site, w.meta)}>
						<!-- eslint-disable-next-line svelte/no-at-html-tags -->
						{@html richText(text(w).title)}
					</a>
					<span class="muted">· {siteText(w.site).subject()}</span>
				</li>
			{/each}
		</ul>
	</details>
</section>

<style>
	.why {
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 880px;
		margin: 0 auto 48px;
		padding: 28px;
		background:
			radial-gradient(
				120% 140% at 0% 0%,
				color-mix(in srgb, var(--soft) 70%, transparent),
				transparent 60%
			),
			var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-lg);
		box-shadow: var(--lift-shadow);
	}
	.why__top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
	}
	.badge {
		padding: 4px 12px;
		color: #fff;
		font-size: 12px;
		font-weight: 700;
		background: var(--grad-warm);
		border-radius: 999px;
		box-shadow: 0 6px 14px -8px var(--glow-warm);
	}
	.subject {
		color: var(--strong);
		font-size: 13px;
		font-weight: 700;
	}
	h2 {
		margin: 0;
		font-size: clamp(22px, 4vw, 30px);
		line-height: 1.25;
	}
	h2 a {
		color: var(--ink);
		text-decoration: none;
	}
	h2 a:hover {
		text-decoration: underline;
	}
	.summary {
		margin: 0;
		color: var(--ink-2);
		line-height: 1.55;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.earlier summary {
		color: var(--muted);
		font-size: 13px;
		cursor: pointer;
	}
	.earlier ul {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin: 10px 0 0;
		padding-inline-start: 18px;
		font-size: 14px;
	}
	.earlier a {
		color: var(--ink);
	}
	.muted {
		color: var(--muted);
		font-size: 12px;
	}
</style>
