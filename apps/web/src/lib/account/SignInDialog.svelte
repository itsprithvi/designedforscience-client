<script lang="ts">
	/*
	 * The one sign-in dialog (in the root layout; open it with openSignIn()).
	 * Google, or an email code: enter email → we send 6 digits → enter them.
	 * Only offers what the server is configured for (session.features).
	 */
	import { m } from '#lib/i18n/messages.ts';
	import { session } from './session.svelte.ts';
	import { signIn } from './signin.svelte.ts';

	let dialog: HTMLDialogElement;
	let stage = $state<'email' | 'code'>('email');
	let email = $state('');
	let code = $state('');
	let busy = $state(false);
	let error = $state('');

	$effect(() => {
		if (signIn.open && !dialog.open) {
			stage = 'email';
			code = '';
			error = '';
			dialog.showModal();
		} else if (!signIn.open && dialog.open) dialog.close();
	});

	// Close once signed in.
	$effect(() => {
		if (session.user) signIn.open = false;
	});

	async function send(e: SubmitEvent) {
		e.preventDefault();
		busy = true;
		error = '';
		try {
			await session.sendCode(email);
			stage = 'code';
		} catch {
			error = m.signin_error();
		} finally {
			busy = false;
		}
	}

	async function verify(e: SubmitEvent) {
		e.preventDefault();
		busy = true;
		error = '';
		try {
			if (!(await session.verifyCode(email, code))) error = m.code_wrong();
		} catch {
			error = m.signin_error();
		} finally {
			busy = false;
		}
	}
</script>

<dialog
	class="signin"
	bind:this={dialog}
	aria-labelledby="signin-title"
	onclose={() => (signIn.open = false)}
	onclick={(e) => e.target === dialog && (signIn.open = false)}
>
	<div class="inner">
		<button class="btn close" onclick={() => (signIn.open = false)} aria-label={m.close_menu()}>
			✕
		</button>
		<h2 id="signin-title">{m.signin_title()}</h2>
		<p class="lead">{m.signin_lead()}</p>

		{#if session.features.google}
			<button class="btn google" onclick={() => session.signInWithGoogle()} disabled={busy}>
				<span aria-hidden="true">G</span>
				{m.signin_google()}
			</button>
			{#if session.features.email}<div class="or">{m.signin_or()}</div>{/if}
		{/if}

		{#if session.features.email}
			{#if stage === 'email'}
				<form onsubmit={send}>
					<label>
						<span>{m.email_label()}</span>
						<input
							class="control"
							type="email"
							autocomplete="email"
							required
							bind:value={email}
							disabled={busy}
						/>
					</label>
					<button class="btn btn--primary" disabled={busy}>{m.send_code()}</button>
				</form>
			{:else}
				<form onsubmit={verify}>
					<p class="sent">{m.code_sent({ email })}</p>
					<label>
						<span>{m.code_label()}</span>
						<input
							class="control code"
							inputmode="numeric"
							autocomplete="one-time-code"
							pattern={'[0-9]{6}'}
							maxlength="6"
							required
							bind:value={code}
							disabled={busy}
						/>
					</label>
					<button class="btn btn--primary" disabled={busy}>{m.verify_code()}</button>
					<button type="button" class="link" onclick={() => (stage = 'email')}>
						{m.change_email()}
					</button>
				</form>
			{/if}
		{/if}

		{#if error}<p class="error" role="alert">{error}</p>{/if}
		<p class="note">{m.signin_note()}</p>
	</div>
</dialog>

<style>
	.signin {
		width: min(400px, 92vw);
		padding: 0;
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		background: var(--sheet);
		color: inherit;
		box-shadow: var(--pop-shadow);
	}
	.signin::backdrop {
		background: rgb(0 0 0 / 0.4);
	}
	.inner {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 22px 20px 18px;
	}
	.close {
		position: absolute;
		top: 10px;
		inset-inline-end: 10px;
		padding: 4px 10px;
	}
	h2 {
		margin: 0;
		font-size: 20px;
	}
	.lead,
	.sent {
		margin: 0;
		color: var(--muted);
	}
	.google {
		justify-content: center;
		gap: 8px;
	}
	.google span {
		font-weight: 700;
		color: var(--blue-ink);
	}
	.or {
		color: var(--muted);
		font-size: 12px;
		text-align: center;
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	label {
		display: flex;
		flex-direction: column;
		gap: 4px;
		font-size: 13px;
	}
	input {
		width: 100%;
	}
	.code {
		letter-spacing: 0.4em;
		font-size: 18px;
		text-align: center;
	}
	.link {
		align-self: center;
		background: none;
		border: none;
		color: var(--muted);
		text-decoration: underline;
		cursor: pointer;
		font: inherit;
		font-size: 12px;
	}
	.error {
		margin: 0;
		color: var(--tone-error);
	}
	.note {
		margin: 0;
		color: var(--muted);
		font-size: 12px;
	}
</style>
