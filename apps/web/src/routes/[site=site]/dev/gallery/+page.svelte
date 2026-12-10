<script lang="ts">
	/*
	 * Visual QA page: every kit entity, drawn with typical props. Not linked
	 * from the app; open /dev/gallery while building visuals.
	 */
	import { richText } from '@dfs/kit-math-2d';
	import SceneStage from '#lib/player/SceneStage.svelte';
	import { gallery } from './gallery.ts';

	let replay = $state(0);
</script>

<svelte:head>
	<title>Visual gallery</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<header class="head">
	<h1>Visual gallery</h1>
	<button class="btn" onclick={() => replay++}>↻ Replay all</button>
</header>

<div class="cards">
	{#each gallery as item (item.name)}
		<section class="card">
			<h2>{item.name}</h2>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p>{@html richText(item.note)}</p>
			<div class="stage">
				<SceneStage scene={item.scene} label={item.name} replayToken={replay} />
			</div>
		</section>
	{/each}
</div>

<style>
	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: 1400px;
		margin: 0 auto 16px;
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(440px, 1fr));
		gap: 16px;
		max-width: 1400px;
		margin: 0 auto;
	}
	.card {
		padding: 12px;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius);
	}
	h2 {
		margin: 0;
		font-size: 16px;
	}
	p {
		margin: 4px 0 8px;
		color: var(--muted);
		font-size: 12px;
	}
	.stage {
		border: 1px solid var(--line-soft);
		border-radius: 8px;
		background: var(--paper-2);
	}
</style>
