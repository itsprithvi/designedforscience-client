<script lang="ts">
	/*
	 * Settings: appearance (light/dark, colour theme, motion), lessons
	 * (autoplay speed), language and account. Everything but the account is
	 * kept in this browser (localStorage), so it works signed out too.
	 */
	import { onMount } from 'svelte';
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
	import { theme, MODES, PALETTES, type Mode, type Palette } from '#lib/state/theme.svelte.ts';
	import { swatches } from '#lib/state/palette-swatches.ts';
	import { autoplay, type Speed } from '#lib/state/autoplay.svelte.ts';
	import { session } from '#lib/account/session.svelte.ts';
	import { openSignIn } from '#lib/account/signin.svelte.ts';
	import LocalePicker from '#lib/layout/LocalePicker.svelte';

	onMount(() => theme.init());

	const modeLabel: Record<Mode, () => string> = {
		system: m.mode_system,
		light: m.mode_light,
		dark: m.mode_dark
	};
	const paletteName = (p: Palette) => m[`palette_${p}`]();
	// The subject colours, shown on the "each subject" swatch.
	const subjectDots = [
		'#1d5fae',
		'#b8541c',
		'#1f8a5b',
		swatches.leaf.light[2],
		swatches.coral.light[2]
	];

	const speeds: { id: Speed; short: string; name: () => string }[] = [
		{ id: 'fast', short: '0.5×', name: m.speed_fast },
		{ id: 'medium', short: '1×', name: m.speed_medium },
		{ id: 'slow', short: '2×', name: m.speed_slow }
	];

	async function download() {
		const data = await session.exportData();
		const url = URL.createObjectURL(
			new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
		);
		const a = Object.assign(document.createElement('a'), { href: url, download: 'my-data.json' });
		a.click();
		URL.revokeObjectURL(url);
	}

	async function remove() {
		if (!confirm(m.delete_confirm())) return;
		await session.deleteAccount();
	}
</script>

<svelte:head>
	<title>{m.settings()} · {m.brand()}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
	<h1>{m.settings()}</h1>

	<section class="card">
		<h2>{m.settings_appearance()}</h2>

		<div class="row">
			<div class="label">
				<span>{m.settings_mode()}</span>
			</div>
			<div class="segmented" role="radiogroup" aria-label={m.settings_mode()}>
				{#each MODES as mode (mode)}
					<button
						role="radio"
						aria-checked={theme.mode === mode}
						class:on={theme.mode === mode}
						onclick={() => theme.setMode(mode)}
					>
						{modeLabel[mode]()}
					</button>
				{/each}
			</div>
		</div>

		<div class="block">
			<div class="label">
				<span>{m.settings_colours()}</span>
				<small>{m.settings_colours_hint()}</small>
			</div>
			<div class="swatches" role="radiogroup" aria-label={m.settings_colours()}>
				{#each PALETTES as p (p)}
					{@const on = theme.palette === p}
					<button
						role="radio"
						aria-checked={on}
						class="swatch"
						class:on
						onclick={() => theme.setPalette(p)}
					>
						<span class="chips" aria-hidden="true">
							{#if p === 'subject'}
								{#each subjectDots as c (c)}<span class="dot" style:background={c}></span>{/each}
							{:else}
								{@const sw = swatches[p]}
								{#each theme.dark ? sw.dark : sw.light as c, i (i)}
									<span class="chip" style:background={c}></span>
								{/each}
							{/if}
						</span>
						<span class="name">{paletteName(p)}</span>
						{#if on}<span class="tick" aria-hidden="true">✓</span>{/if}
					</button>
				{/each}
			</div>
		</div>

		<label class="row toggle">
			<div class="label">
				<span>{m.settings_reduce_motion()}</span>
				<small>{m.settings_reduce_motion_hint()}</small>
			</div>
			<input
				type="checkbox"
				role="switch"
				checked={theme.reduceMotion}
				onchange={(e) => theme.setReduceMotion(e.currentTarget.checked)}
			/>
		</label>
	</section>

	<section class="card">
		<h2>{m.settings_lessons()}</h2>
		<div class="row">
			<div class="label">
				<span>{m.autoplay_speed()}</span>
				<small>{m.settings_speed_hint()}</small>
			</div>
			<div class="segmented" role="radiogroup" aria-label={m.autoplay_speed()}>
				{#each speeds as s (s.id)}
					<button
						role="radio"
						aria-checked={autoplay.speed === s.id}
						class:on={autoplay.speed === s.id}
						title={s.name()}
						onclick={() => autoplay.setSpeed(s.id)}
					>
						{s.short}
					</button>
				{/each}
			</div>
		</div>
	</section>

	<section class="card">
		<h2>{m.language()}</h2>
		<div class="row">
			<div class="label">
				<span>{m.settings_language_hint()}</span>
			</div>
			<LocalePicker />
		</div>
	</section>

	<section class="card">
		<h2>{m.account()}</h2>
		{#if !session.available}
			<p class="muted">{m.settings_no_account()}</p>
		{:else if !session.user}
			<div class="row">
				<div class="label"><span>{m.signin_lead()}</span></div>
				<button class="btn btn--primary" onclick={openSignIn}>{m.sign_in()}</button>
			</div>
		{:else}
			<div class="row">
				<div class="label">
					<span>{session.user.email}</span>
					<small>{m.settings_synced()}</small>
				</div>
				<a class="btn" href={routes.support()}><span aria-hidden="true">☕</span> {m.support()}</a>
			</div>
			<div class="actions">
				<button class="btn" onclick={download}>{m.export_data()}</button>
				<button class="btn" onclick={() => session.signOut()}>{m.sign_out()}</button>
				<button class="btn danger" onclick={remove}>{m.delete_account()}</button>
			</div>
		{/if}
	</section>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: 16px;
		max-width: 860px;
		margin: 0 auto;
	}
	h1 {
		margin: 4px 0 0;
		font-size: clamp(22px, 3vw, 28px);
	}
	.card {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: 18px 20px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--card-shadow);
	}
	h2 {
		margin: 0;
		font-size: 13px;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--muted);
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px 16px;
	}
	.block {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.label {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
		font-weight: 600;
	}
	.label small,
	.muted {
		color: var(--muted);
		font-size: 13px;
		font-weight: 400;
	}
	.segmented {
		display: flex;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		overflow: hidden;
	}
	.segmented button {
		padding: 7px 14px;
		border: none;
		background: var(--card);
		color: var(--muted);
		font: inherit;
		font-size: 14px;
		font-weight: 600;
		cursor: pointer;
	}
	.segmented button + button {
		border-inline-start: 1px solid var(--edge);
	}
	.segmented button.on {
		background: var(--brand-soft);
		color: var(--ink);
	}
	.swatches {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 10px;
	}
	.swatch {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 10px;
		border: 1px solid var(--edge);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--ink);
		font: inherit;
		font-size: 13px;
		font-weight: 600;
		text-align: start;
		cursor: pointer;
	}
	.swatch:hover {
		border-color: var(--line-strong);
	}
	.swatch.on {
		border-color: var(--brand);
		box-shadow: var(--pop-shadow);
	}
	.chips {
		display: flex;
		height: 28px;
		border-radius: 6px;
		overflow: hidden;
		border: 1px solid var(--line);
	}
	.chip {
		flex: 1;
	}
	.dot {
		flex: 1;
	}
	.tick {
		position: absolute;
		top: 6px;
		inset-inline-end: 8px;
		display: grid;
		place-items: center;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--ink);
		color: var(--paper);
		font-size: 11px;
	}
	.toggle {
		cursor: pointer;
	}
	input[type='checkbox'] {
		appearance: none;
		position: relative;
		flex: none;
		width: 44px;
		height: 24px;
		margin: 0;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		background: var(--card-2);
		cursor: pointer;
		transition: background 0.15s ease;
	}
	input[type='checkbox']::after {
		content: '';
		position: absolute;
		top: 2px;
		inset-inline-start: 2px;
		width: 17px;
		height: 17px;
		border-radius: 50%;
		background: var(--muted-2);
		transition: transform 0.15s ease;
	}
	input[type='checkbox']:checked {
		background: var(--brand);
		border-color: var(--brand);
	}
	input[type='checkbox']:checked::after {
		background: var(--sheet);
		transform: translateX(20px);
	}
	:global([dir='rtl']) input[type='checkbox']:checked::after {
		transform: translateX(-20px);
	}
	input[type='checkbox']:focus-visible,
	.swatch:focus-visible,
	.segmented button:focus-visible {
		outline: 2px solid var(--brand);
		outline-offset: 2px;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	.danger {
		color: var(--tone-error);
	}
</style>
