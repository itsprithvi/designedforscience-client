<script lang="ts">
	let dialog: HTMLDialogElement;
	let open = $state(false);

	$effect(() => {
		if (open) dialog?.showModal();
		else dialog?.close();
	});
</script>

<button
	class="control control--icon contributor"
	onclick={() => (open = true)}
	aria-label="About the contributor"
	title="About the contributor"
>
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="12" cy="8" r="3.5" />
		<path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
	</svg>
</button>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	class="about"
	aria-label="About the contributor"
	onclose={() => (open = false)}
	onclick={(e) => e.target === dialog && (open = false)}
>
	<div class="inner">
		<button class="close" onclick={() => (open = false)} aria-label="Close">✕</button>

		<div class="avatar" aria-hidden="true">P</div>

		<div class="info">
			<h2>Preethiveeraj</h2>
			<p class="role">Software Developer</p>
		</div>

		<p class="bio">
			Built Designed for Science to make free, thoughtfully designed science education available to
			everyone — across languages, devices and backgrounds. Passionate about clean software, learning
			tools, and getting the details right.
		</p>

		<a
			class="linkedin"
			href="https://www.linkedin.com/in/preethiveeraj-v-354454152/"
			target="_blank"
			rel="noopener noreferrer"
		>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path
					d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"
				/>
				<circle cx="4" cy="4" r="2" />
			</svg>
			View on LinkedIn
		</a>
	</div>
</dialog>

<style>
	.contributor {
		display: grid;
		place-items: center;
		color: var(--ink);
	}
	.contributor svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	/* ── Dialog ── */
	.about {
		width: min(360px, 92vw);
		padding: 0;
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		background: var(--sheet);
		color: inherit;
		box-shadow: var(--pop-shadow);
	}
	.about::backdrop {
		background: rgb(0 0 0 / 0.35);
	}
	.inner {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		padding: 32px 24px 24px;
		text-align: center;
	}
	.close {
		position: absolute;
		top: 10px;
		inset-inline-end: 10px;
		padding: 4px 10px;
		border: 1px solid var(--edge);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--muted);
		font: inherit;
		font-size: 13px;
		cursor: pointer;
	}
	.close:hover {
		color: var(--ink);
	}
	.avatar {
		width: 64px;
		height: 64px;
		border-radius: 50%;
		background: var(--brand-soft);
		color: var(--brand);
		font-size: 26px;
		font-weight: 800;
		display: grid;
		place-items: center;
		border: 2px solid color-mix(in srgb, var(--brand) 20%, transparent);
	}
	.info {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	h2 {
		margin: 0;
		font-size: 20px;
		font-weight: 800;
	}
	.role {
		margin: 0;
		font-size: 13px;
		color: var(--muted);
	}
	.bio {
		margin: 4px 0 0;
		font-size: 14px;
		line-height: 1.6;
		color: var(--ink);
		max-width: 38ch;
	}
	.linkedin {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		margin-top: 6px;
		padding: 8px 16px;
		border: 1px solid var(--edge);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--ink);
		font-size: 13px;
		font-weight: 600;
		text-decoration: none;
	}
	.linkedin:hover {
		border-color: #0a66c2;
		color: #0a66c2;
	}
	.linkedin svg {
		width: 16px;
		height: 16px;
		fill: currentColor;
	}
</style>
