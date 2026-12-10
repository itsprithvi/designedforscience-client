<script lang="ts">
	/*
	 * The small square logo: ∑ for math, an atom for physics, a flask for
	 * chemistry, and three linked dots (one per course) for Designed for Science.
	 */
	import type { SiteId } from '#lib/site.ts';
	import SubjectIcon from './SubjectIcon.svelte';

	let { site }: { site: SiteId | undefined } = $props();
</script>

<span class="mark" aria-hidden="true">
	{#if site}
		<span class="icon"><SubjectIcon {site} size={18} /></span>
	{:else}
		<svg viewBox="0 0 24 24" width="20" height="20">
			<path
				d="M12 6.5L7 15h10z"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
			<circle cx="12" cy="6.5" r="3" fill="#1d5fae" stroke="currentColor" stroke-width="1.3" />
			<circle cx="7" cy="15.5" r="3" fill="#e0663a" stroke="currentColor" stroke-width="1.3" />
			<circle cx="17" cy="15.5" r="3" fill="#2f9e6a" stroke="currentColor" stroke-width="1.3" />
		</svg>
	{/if}
</span>

<style>
	.icon {
		display: flex;
		/* A home-page card sets --strong to its course's colour. */
		color: var(--strong, var(--brand));
	}
	.mark {
		display: grid;
		place-items: center;
		flex: none;
		width: 32px;
		height: 32px;
		border: 1px solid var(--edge);
		border-radius: 8px;
		background: var(--brand-soft);
		box-shadow: var(--pop-shadow);
		font-weight: 700;
	}
</style>
