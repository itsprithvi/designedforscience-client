<script lang="ts">
	/* A small line icon for each kind of step (drawn in the current colour, 24×24). */
	import type { Chapter } from '@dfs/content';

	let { chapter }: { chapter: Chapter } = $props();
</script>

<svg viewBox="0 0 24 24" aria-hidden="true">
	{#if chapter === 'problem'}
		<!-- a flag: the situation to solve -->
		<path d="M6 21V4M6 4h11l-2.5 4L17 12H6" />
	{:else if chapter === 'predict'}
		<!-- a question mark -->
		<path d="M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.6V14M12 18h.01" />
	{:else if chapter === 'explore'}
		<!-- a compass -->
		<circle cx="12" cy="12" r="9" />
		<path d="m15.5 8.5-2 5-5 2 2-5z" />
	{:else if chapter === 'derive'}
		<!-- steps leading to a result -->
		<path d="M4 19h4v-4h4v-4h4V7h4" />
	{:else if chapter === 'insight'}
		<!-- a spark -->
		<path
			d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"
		/>
	{:else if chapter === 'technique'}
		<!-- a wrench -->
		<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3z M14.5 6.5 17 4l3 3-2.5 2.5" />
	{:else if chapter === 'prove'}
		<!-- a shield with a tick -->
		<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
		<path d="m9 12 2 2 4-4" />
	{:else}
		<!-- recap: a list -->
		<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
	{/if}
</svg>
