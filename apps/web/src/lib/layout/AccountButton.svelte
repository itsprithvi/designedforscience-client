<script lang="ts">
	/*
	 * Top bar, far right. Signed out: "Sign in" and a ⚙ Settings link.
	 * Signed in: the learner's initial with a small menu (Settings,
	 * Membership, Sign out). Downloading data and deleting the account are
	 * in Settings → Account. Without a backend only ⚙ shows.
	 */
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
	import { session } from '#lib/account/session.svelte.ts';
	import { openSignIn } from '#lib/account/signin.svelte.ts';

	let menu = $state<HTMLDetailsElement>();

	const initial = $derived(
		(session.user?.name || session.user?.email || '?').charAt(0).toUpperCase()
	);
	const close = () => {
		if (menu) menu.open = false;
	};

	async function signOut() {
		await session.signOut();
		close();
	}
</script>

{#snippet chai()}
	<a
		class="control control--icon chai"
		href={routes.support()}
		aria-label={m.support()}
		title={m.support()}
	>
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
			<path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" />
			<path class="steam" d="M8 3.5c-.8.9.8 1.6 0 2.5M12 3.5c-.8.9.8 1.6 0 2.5" />
		</svg>
	</a>
{/snippet}

{#if session.available && session.user}
	{@render chai()}
	<details class="account" bind:this={menu}>
		<summary class="control control--icon" aria-label={m.account()} title={session.user.email}>
			{initial}
		</summary>
		<div class="menu">
			<div class="who">
				<span class="email">{session.user.email}</span>
			</div>
			<a href={routes.settings()} onclick={close}>
				<span aria-hidden="true">⚙</span>
				{m.settings()}
			</a>
			<button onclick={signOut}>{m.sign_out()}</button>
		</div>
	</details>
{:else}
	<a
		class="control control--icon gear"
		href={routes.settings()}
		aria-label={m.settings()}
		title={m.settings()}
	>
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<circle cx="12" cy="12" r="3.2" />
			<path
				d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.5 7.5 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 2.6-1.5l2.4 1 2-3.4z"
			/>
		</svg>
	</a>
	{@render chai()}
	{#if session.available}
		<button class="control signin" onclick={openSignIn}>{m.sign_in()}</button>
	{/if}
{/if}

<style>
	.account {
		position: relative;
	}
	.signin {
		white-space: nowrap;
	}
	.gear,
	.chai {
		display: grid;
		place-items: center;
		color: var(--ink);
	}
	.chai svg {
		width: 19px;
		height: 19px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.chai:hover .steam {
		animation: steam 1.2s ease-in-out infinite;
	}
	@keyframes steam {
		50% {
			transform: translateY(-1.5px);
			opacity: 0.5;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.chai:hover .steam {
			animation: none;
		}
	}
	.gear svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linejoin: round;
	}
	summary {
		display: grid;
		place-items: center;
		list-style: none;
		cursor: pointer;
		font-weight: 700;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.menu {
		position: absolute;
		inset-inline-end: 0;
		top: calc(100% + 6px);
		z-index: 20;
		display: flex;
		flex-direction: column;
		min-width: 220px;
		padding: 6px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-sm);
		box-shadow: var(--pop-shadow);
	}
	.who {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 6px 8px 8px;
		border-bottom: 1px solid var(--line);
		margin-bottom: 4px;
	}
	.email {
		font-size: 12px;
		color: var(--muted);
		overflow-wrap: anywhere;
	}
	.menu a,
	.menu button {
		padding: 7px 8px;
		border: none;
		border-radius: 6px;
		background: none;
		color: inherit;
		font: inherit;
		text-align: start;
		text-decoration: none;
		cursor: pointer;
	}
	.menu a:hover,
	.menu button:hover {
		background: var(--card);
	}
</style>
