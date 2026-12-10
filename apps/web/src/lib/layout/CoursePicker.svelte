<script lang="ts">
	/*
	 * The course menu in the header: a button showing the current course (or
	 * "Subjects" on shared pages) that opens a list of every course with its
	 * icon, tagline and lesson count. Built from SITES (lib/site.ts), so a new
	 * course (botany, zoology…) appears here once it is added there.
	 * Closes on choosing, Escape, a click outside, or moving to another page.
	 */
	import { page } from '$app/state';
	import { courses, currentSite } from '#lib/courses.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { siteText } from '#lib/i18n/site-text.ts';
	import { routes } from '#lib/routes.ts';
	import { SITES } from '#lib/site.ts';
	import SubjectIcon from './SubjectIcon.svelte';

	/** `end`: the picker sits at the end of the header, so its menu opens towards the start. */
	let { end = false }: { end?: boolean } = $props();

	const site = $derived(currentSite());
	const items = SITES.map((s) => ({ site: s, lessons: courses[s].allLessons().length }));

	let open = $state(false);
	let root: HTMLElement;
	let button: HTMLButtonElement;

	// Close after moving to another page (including through the menu).
	$effect(() => {
		void page.url.pathname;
		open = false;
	});

	function onWindowClick(e: MouseEvent) {
		if (open && !root.contains(e.target as Node)) open = false;
	}
	function onKey(e: KeyboardEvent) {
		if (e.key === 'Escape' && open) {
			open = false;
			button.focus();
		}
	}
</script>

<svelte:window onclick={onWindowClick} onkeydown={onKey} />

<div class="picker" class:picker--end={end} bind:this={root}>
	<button
		bind:this={button}
		class="trigger trigger--{site ?? 'none'}"
		class:trigger--set={site}
		aria-expanded={open}
		aria-controls="course-menu"
		onclick={() => (open = !open)}
	>
		{#if site}
			<span class="icon"><SubjectIcon {site} /></span>
			<span>{siteText(site).subject()}</span>
		{:else}
			<span>{m.subjects_label()}</span>
		{/if}
		<span class="chevron" class:chevron--open={open} aria-hidden="true">▾</span>
	</button>

	{#if open}
		<nav id="course-menu" class="menu" aria-label={m.subjects_label()}>
			<ul>
				{#each items as it (it.site)}
					<li>
						<a
							class="item item--{it.site}"
							class:item--on={it.site === site}
							aria-current={it.site === site ? 'page' : undefined}
							href={routes.course(it.site)}
						>
							<span class="item__icon"><SubjectIcon site={it.site} size={20} /></span>
							<span class="item__text">
								<span class="item__name">{siteText(it.site).subject()}</span>
								<span class="item__tag">{siteText(it.site).tagline()}</span>
								<span class="item__meta">{m.lessons_count({ count: it.lessons })}</span>
							</span>
							{#if it.site === site}<span class="item__tick" aria-hidden="true">✓</span>{/if}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</div>

<style>
	.picker {
		position: relative;
	}
	/* Each course's colour (as in tokens.css), so every course reads right on any page. */
	.trigger,
	.item {
		--soft: var(--card);
		--strong: var(--ink);
	}
	.trigger--math,
	.item--math {
		--soft: #d4e6fb;
		--strong: #1d5fae;
	}
	.trigger--physics,
	.item--physics {
		--soft: #fde2c4;
		--strong: #b8541c;
	}
	.trigger--chemistry,
	.item--chemistry {
		--soft: #cdebd9;
		--strong: #1f8a5b;
	}
	.trigger--botany,
	.item--botany {
		--soft: #e6f8ce;
		--strong: #527722;
	}
	.trigger--zoology,
	.item--zoology {
		--soft: #fad5cc;
		--strong: #953a23;
	}
	:global([data-theme='dark']) .trigger--math,
	:global([data-theme='dark']) .item--math {
		--soft: #1f3a5c;
		--strong: #8fc2ff;
	}
	:global([data-theme='dark']) .trigger--physics,
	:global([data-theme='dark']) .item--physics {
		--soft: #4d3a24;
		--strong: #ffa463;
	}
	:global([data-theme='dark']) .trigger--chemistry,
	:global([data-theme='dark']) .item--chemistry {
		--soft: #1f4434;
		--strong: #5fd39a;
	}
	:global([data-theme='dark']) .trigger--botany,
	:global([data-theme='dark']) .item--botany {
		--soft: #3b4b26;
		--strong: #bfed82;
	}
	:global([data-theme='dark']) .trigger--zoology,
	:global([data-theme='dark']) .item--zoology {
		--soft: #4d2c23;
		--strong: #f2947d;
	}

	.trigger {
		display: flex;
		align-items: center;
		gap: 8px;
		height: 38px;
		padding-inline: 14px 10px;
		border: 1px solid var(--line-strong);
		border-radius: 10px;
		background: var(--card);
		color: var(--ink);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
		white-space: nowrap;
	}
	.trigger--set {
		background: var(--soft);
		border-color: var(--brand);
		box-shadow: var(--pop-shadow);
	}
	.trigger:hover {
		border-color: var(--line-strong);
	}
	.icon,
	.item__icon {
		display: flex;
		color: var(--strong);
	}
	.chevron {
		color: var(--muted);
		transition: transform 0.15s;
	}
	.chevron--open {
		transform: rotate(180deg);
	}

	.picker--end .menu {
		inset-inline-start: auto;
		inset-inline-end: 0;
	}
	.menu {
		position: absolute;
		top: calc(100% + 8px);
		inset-inline-start: 0;
		z-index: 20;
		width: min(360px, calc(100vw - 24px));
		max-height: min(70vh, 520px);
		overflow-y: auto;
		padding: 6px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
		box-shadow: var(--pop-shadow), var(--card-shadow);
	}
	ul {
		display: flex;
		flex-direction: column;
		gap: 2px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.item {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		padding: 10px;
		border-radius: 9px;
		text-decoration: none;
		color: var(--ink);
	}
	.item:hover,
	.item:focus-visible {
		background: var(--card);
	}
	.item--on {
		background: var(--soft);
	}
	.item__icon {
		flex: none;
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border: 1px solid var(--edge);
		border-radius: 8px;
		background: var(--soft);
	}
	.item__text {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}
	.item__name {
		font-weight: 700;
	}
	.item__tag {
		color: var(--muted);
		font-size: 12px;
		line-height: 1.4;
	}
	.item__meta {
		color: var(--strong);
		font-size: 11px;
		font-weight: 700;
	}
	.item__tick {
		margin-inline-start: auto;
		color: var(--strong);
		font-weight: 700;
	}
</style>
