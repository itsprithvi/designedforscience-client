<script lang="ts">
	/*
	 * Contact form. It posts to the shared backend (POST /api/report), which
	 * saves the message and emails it to the team. The team's address never
	 * appears on the site. An email address is required, so the team knows
	 * who wrote and can ask for details. Links can say which page the report is about:
	 * /contact?from=/math/learn/x/y (the footer's "Report a problem" does this).
	 */
	import { onMount } from 'svelte';
	import { ApiError, type ReportKind } from '@dfs/account';
	import { m } from '#lib/i18n/messages.ts';
	import { session } from '#lib/account/session.svelte.ts';
	import { MEMBERSHIP, business, isPlaceholder, isSite } from '#lib/site.ts';

	const kinds: { id: ReportKind; label: () => string }[] = [
		{ id: 'lesson', label: m.report_kind_lesson },
		{ id: 'payment', label: m.report_kind_payment },
		{ id: 'signin', label: m.report_kind_signin },
		{ id: 'idea', label: m.report_kind_idea },
		{ id: 'other', label: m.report_kind_other }
	];

	let kind = $state<ReportKind>('lesson');
	let message = $state('');
	let email = $state('');
	let website = $state(''); // hidden from people; bots fill it in
	let page = $state('');
	let busy = $state(false);
	let sent = $state(false);
	let error = $state('');

	onMount(() => {
		// Read on the client: the page is pre-rendered without a query string.
		const from = new URLSearchParams(location.search).get('from') ?? '';
		if (from.startsWith('/') && !from.startsWith('//') && from.length <= 300) {
			page = from;
			if (!/\/learn\//.test(from)) kind = 'other';
		}
	});

	// Signed in: their account address is used unless they type another.
	$effect(() => {
		if (session.user && !email) email = session.user.email;
	});

	async function send(event: SubmitEvent) {
		event.preventDefault();
		error = '';
		if (message.trim().length < 10) {
			error = m.report_too_short();
			return;
		}
		if (!email.trim()) {
			error = m.report_email_needed();
			return;
		}
		busy = true;
		try {
			// Filed under the course the page belongs to (/math/…), or the whole site.
			const about = page.split('/')[1];
			await session.report(isSite(about) ? about : MEMBERSHIP, {
				kind,
				message: message.trim(),
				email: email.trim(),
				page: page || undefined,
				website
			});
			sent = true;
		} catch (e) {
			const code = e instanceof ApiError ? e.code : '';
			error =
				code === 'invalid_email'
					? m.report_bad_email()
					: code === 'too_many_requests'
						? m.report_rate_limited()
						: m.report_failed();
		} finally {
			busy = false;
		}
	}
</script>

<svelte:head>
	<title>{m.contact()} · {m.brand()}</title>
	<meta name="description" content={m.contact_lead()} />
</svelte:head>

<section class="hero">
	<h1>{m.contact()}</h1>
	<p>{m.contact_lead()}</p>
</section>

<section class="card" aria-live="polite">
	{#if sent}
		<p class="ok">{m.report_sent()}</p>
		<p class="muted">{m.report_sent_reply()}</p>
	{:else}
		<form onsubmit={send} novalidate>
			<label>
				<span>{m.report_kind()}</span>
				<select class="control" bind:value={kind} disabled={busy}>
					{#each kinds as k (k.id)}<option value={k.id}>{k.label()}</option>{/each}
				</select>
			</label>
			{#if page}<p class="muted small">{m.report_page({ page })}</p>{/if}
			<label>
				<span>{m.report_message()}</span>
				<textarea
					class="control"
					rows="6"
					maxlength="5000"
					required
					bind:value={message}
					disabled={busy}
					aria-describedby="report-hint"></textarea>
				<small id="report-hint" class="muted">{m.report_message_hint()}</small>
			</label>
			<label>
				<span>{m.report_email()}</span>
				<input
					class="control"
					type="email"
					autocomplete="email"
					required
					bind:value={email}
					disabled={busy}
				/>
			</label>
			<label class="trap" aria-hidden="true">
				Website <input tabindex="-1" autocomplete="off" bind:value={website} />
			</label>
			{#if error}<p class="error" role="alert">{error}</p>{/if}
			<button class="btn btn--primary" disabled={busy}>
				{busy ? m.report_sending() : m.report_send()}
			</button>
		</form>
	{/if}
</section>

<!-- Business details (Razorpay asks for them on the contact page), once filled in in lib/site.ts.
     The name alone would only repeat the header and footer. -->
{#if !isPlaceholder(business.address)}
	<p class="business muted small" lang="en" dir="ltr">
		{business.name}, {business.address}{#if !isPlaceholder(business.phone)}
			· {business.phone}{/if}
	</p>
{/if}

<style>
	.hero {
		max-width: 760px;
		margin: 24px auto 20px;
		text-align: center;
	}
	.hero h1 {
		font-size: clamp(26px, 5vw, 40px);
		margin: 0 0 8px;
	}
	.hero p {
		color: var(--muted);
		margin: 0;
	}
	.card {
		max-width: 560px;
		margin: 0 auto 16px;
		padding: 24px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--pop-shadow);
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	label {
		display: flex;
		flex-direction: column;
		gap: 6px;
		font-size: 14px;
		font-weight: 700;
	}
	label small {
		font-weight: 400;
	}
	.control {
		width: 100%;
		font-weight: 400;
	}
	textarea.control {
		height: auto;
		padding: 10px;
		resize: vertical;
		line-height: 1.5;
	}
	button {
		align-self: flex-start;
	}
	/* Off-screen, not display:none, so simple bots still see and fill it. */
	/* Hidden from people, still filled in by spam bots. Kept in place (not
	   moved far off to one side, which made right-to-left pages scroll). */
	.trap {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		opacity: 0;
		pointer-events: none;
	}
	p {
		margin: 0;
	}
	.ok {
		color: var(--tone-result);
		font-weight: 700;
		margin-bottom: 6px;
	}
	.error {
		color: var(--tone-error);
	}
	.muted {
		color: var(--muted);
	}
	.small {
		font-size: 12px;
	}
	.business {
		max-width: 560px;
		margin: 0 auto 32px;
		text-align: center;
	}
</style>
