<script lang="ts">
	/*
	 * A course's small icon, drawn in the current colour: ∑ (math), an atom
	 * (physics), a flask (chemistry), a leaf (botany), a paw (zoology); an open book for a course without its own yet.
	 */
	import type { SiteId } from '#lib/site.ts';

	let { site, size = 16 }: { site: SiteId; size?: number } = $props();
</script>

<svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
	{#if site === 'math'}
		<path
			d="M18 4H6l7 8-7 8h12"
			fill="none"
			stroke="currentColor"
			stroke-width="2.4"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	{:else if site === 'physics'}
		<g fill="none" stroke="currentColor" stroke-width="1.7">
			<ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
			<ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
			<ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-60 12 12)" />
		</g>
		<circle cx="12" cy="12" r="2.2" fill="currentColor" />
	{:else if site === 'chemistry'}
		<path
			d="M9 3h6M10 3v6l-5 8.5A1.6 1.6 0 0 0 6.4 20h11.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<path d="M7.6 15.5h8.8l1.6 2.6c.3.5 0 .9-.5.9H6.5c-.5 0-.8-.4-.5-.9z" fill="currentColor" />
	{:else if site === 'botany'}
		<path
			d="M5 19C5 10 10 5 20 4c0 9-4.5 15-12.5 15H5z"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linejoin="round"
		/>
		<path
			d="M5 19l9-9"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
		/>
	{:else if site === 'zoology'}
		<ellipse cx="12" cy="15.5" rx="4.6" ry="3.9" fill="currentColor" />
		<ellipse cx="5.6" cy="10.4" rx="1.9" ry="2.4" fill="currentColor" />
		<ellipse cx="9.4" cy="6.4" rx="1.9" ry="2.5" fill="currentColor" />
		<ellipse cx="14.6" cy="6.4" rx="1.9" ry="2.5" fill="currentColor" />
		<ellipse cx="18.4" cy="10.4" rx="1.9" ry="2.4" fill="currentColor" />
	{:else}
		<path
			d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linejoin="round"
		/>
	{/if}
</svg>
