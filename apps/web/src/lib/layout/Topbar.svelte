<script lang="ts">
	/*
	 * The one header on every page: Designed for Science on the left and,
	 * inside a course, its Learn / Case studies / Big ideas tabs; on the
	 * right, the subject dropdown, then language, theme, support and account.
	 * On phones the subject dropdown moves down beside the tabs (the top row
	 * has no room for it).
	 */
	import { page } from '$app/state';
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
	import BrandMark from './BrandMark.svelte';
	import CoursePicker from './CoursePicker.svelte';
	import CourseTabs from './CourseTabs.svelte';
	import { currentSite } from '#lib/courses.ts';
	import LocalePicker from './LocalePicker.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import AccountButton from './AccountButton.svelte';
	import ContributorButton from './ContributorButton.svelte';

	const site = $derived(currentSite());
	const home = $derived(page.url.pathname === '/');
</script>

<header class="topbar" class:topbar--home={home}>
	<a class="brand" href={routes.home()}>
		<BrandMark site={undefined} />
		<span class="brand__text">{m.brand()}</span>
	</a>
	<!-- Not on the home page: its course cards already offer the same choice. -->
	{#if !home}
		<div class="course" class:course--bare={!site}>
			<span class="narrow-only"><CoursePicker /></span>
			{#if site}<CourseTabs {site} />{/if}
		</div>
	{/if}
	<div class="tools">
		{#if !home}<span class="wide-only"><CoursePicker end /></span>{/if}
		<LocalePicker />
		<ThemeToggle />
		<AccountButton />
		<ContributorButton />
	</div>
</header>

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		align-items: center;
		gap: 20px;
		height: var(--topbar-h);
		padding-inline: 24px;
		background: color-mix(in srgb, var(--paper) 82%, transparent);
		backdrop-filter: saturate(1.6) blur(14px);
		-webkit-backdrop-filter: saturate(1.6) blur(14px);
		border-bottom: 1px solid var(--edge);
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		font-weight: 800;
		font-size: 17px;
		letter-spacing: -0.01em;
		text-decoration: none;
		white-space: nowrap;
	}
	/* The course dropdown, then (inside a course) its Learn / Case studies tabs. */
	.course {
		display: flex;
		align-items: center;
		gap: 12px;
		align-self: stretch;
		padding-inline-start: 20px;
		border-inline-start: 1px solid var(--edge);
	}
	.narrow-only {
		display: none;
	}
	.wide-only {
		display: contents;
	}
	/* Shared pages (settings, support…) have no tabs: nothing left of the tools on wide screens. */
	.course--bare {
		display: none;
	}
	.tools {
		display: flex;
		gap: 8px;
		align-items: center;
		margin-inline-start: auto;
	}
	/* Narrower screens: the name goes; the logo still leads home. */
	@media (max-width: 1080px) {
		.topbar {
			gap: 14px;
		}
		.topbar:not(.topbar--home) .brand__text {
			display: none;
		}
		.course {
			min-width: 0;
			padding-inline-start: 14px;
		}
		.tools :global(select) {
			max-width: 150px;
		}
	}
	/* Phones and small tablets: logo and tools on top; the course dropdown and
	   its tabs below. (Same breakpoint as the lesson player's bottom bar.) */
	@media (max-width: 860px) {
		.brand__text {
			display: none;
		}
		.topbar {
			flex-wrap: wrap;
			height: auto;
			padding: 8px 12px 0;
			gap: 8px;
			row-gap: 6px;
		}
		.tools {
			gap: 6px;
			min-width: 0;
		}
		.tools :global(select) {
			max-width: 118px;
		}
		/* Slightly smaller controls, so logo and tools share one row on a phone. */
		.tools :global(.control) {
			height: 34px;
			padding-inline: 9px;
			border-radius: 10px;
		}
		.tools :global(select.control) {
			padding-inline-end: 26px;
			background-position: right 9px center;
		}
		.tools :global(.control--icon) {
			width: 34px;
			padding: 0;
		}
		.narrow-only {
			display: contents;
		}
		.wide-only {
			display: none;
		}
		.course--bare {
			display: flex;
		}
		.course {
			order: 3;
			flex: 1 1 100%;
			min-width: 0;
			padding-inline-start: 0;
			border-inline-start: none;
			gap: 8px;
			min-height: 46px;
		}
		.course :global(.picker) {
			flex: none;
		}
	}
</style>
