<script lang="ts">
	/* Inside a course, in the header: its sections, Learn (the course map), Case studies and Big ideas. */
	import { page } from '$app/state';
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
	import type { SiteId } from '#lib/site.ts';

	let { site }: { site: SiteId } = $props();

	const section = $derived(page.url.pathname.match(/^\/[a-z]+\/(cases|ideas)(\/|$)/)?.[1]);
	const tabs = $derived([
		{ label: m.nav_learn(), href: routes.course(site), on: !section },
		{ label: m.cases_nav(), href: routes.cases(site), on: section === 'cases' },
		{ label: m.ideas_nav(), href: routes.ideas(site), on: section === 'ideas' }
	]);
</script>

<nav class="tabs">
	{#each tabs as t, i (t.href)}
		<a class="tab" class:tab--on={t.on} aria-current={t.on ? 'page' : undefined} href={t.href}>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				{#if i === 0}
					<!-- Learn: an open book -->
					<path
						d="M3 5.5c3-1.3 6-1.3 9 .5 3-1.8 6-1.8 9-.5v13c-3-1.3-6-1.3-9 .5-3-1.8-6-1.8-9-.5z"
					/>
					<path d="M12 6v13" />
				{:else if i === 2}
					<!-- Big ideas: a sparkle -->
					<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z" />
					<path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
				{:else}
					<!-- Case studies: a light bulb -->
					<path d="M9 17h6M10 20.5h4" />
					<path
						d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"
					/>
				{/if}
			</svg>
			{t.label}
		</a>
	{/each}
</nav>

<style>
	/* A pill group in the header; the current section wears the course's gradient. */
	.tabs {
		display: flex;
		align-items: center;
		gap: 2px;
		padding: 4px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: 14px;
		box-shadow: var(--card-shadow);
	}
	.tab {
		display: flex;
		align-items: center;
		gap: 7px;
		height: 34px;
		padding: 0 14px;
		color: var(--ink-2);
		font-size: 14px;
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;
		border-radius: 10px;
		transition: background 0.15s ease;
	}
	.tab svg {
		flex: none;
		width: 17px;
		height: 17px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.tab:hover {
		background: var(--paper-2);
	}
	.tab--on,
	.tab--on:hover {
		color: var(--on-grad);
		background: var(--grad);
		box-shadow: 0 6px 16px -8px var(--glow);
	}
	@media (max-width: 860px) {
		.tabs {
			flex: 1;
			min-width: 0;
		}
		/* Long tab names (in some languages) wrap rather than widen the page. */
		.tab {
			flex: 1;
			min-width: 0;
			justify-content: center;
			padding: 0 8px;
			white-space: normal;
			text-align: center;
			line-height: 1.2;
		}
	}
</style>
