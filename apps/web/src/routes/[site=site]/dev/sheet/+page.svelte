<script lang="ts">
	/*
	 * DEVELOPMENT ONLY. The tool loads every lesson (lib/dev/full-courses.ts), so it
	 * must never reach the production build: `import.meta.env.DEV` is false
	 * there, the import below is dropped, and so is everything it pulls in
	 * (scripts/check-public-build.mjs checks no paid lesson text leaks).
	 */
	const tool = import.meta.env.DEV ? import('./SheetTool.svelte') : null;
</script>

{#if tool}
	{#await tool then mod}
		<mod.default />
	{/await}
{:else}
	<p>This tool is only available in development (pnpm dev).</p>
{/if}
