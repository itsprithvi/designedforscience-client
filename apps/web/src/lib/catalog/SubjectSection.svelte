<script lang="ts">
	/*
	 * A subject on the course map: the course menu on the left, and the open
	 * layer (its puzzle, then its modules) on the right. The URL hash names
	 * the layer or module, so links like /#chemistry-matter open the right place.
	 */
	import { onMount, tick } from 'svelte';
	import { layerModules, type Level, type SubjectMeta } from '@dfs/content';
	import CourseMenu from './CourseMenu.svelte';
	import LayerSection from './LayerSection.svelte';

	let { subject }: { subject: SubjectMeta } = $props();

	const layers = $derived(
		// Every layer shows, even before its modules are coded: its puzzle is playable.
		subject.layers.map((layer) => ({ layer, modules: layerModules(subject, layer.id) }))
	);

	let selected = $state<Level>('beginner');
	let current = $state('');

	/** Which layer a hash points into: a layer, its puzzle, or one of its modules. */
	function layerFor(hash: string): Level | undefined {
		const id = hash.replace(/^#/, '').replace(`${subject.id}-`, '');
		return layers.find(
			({ layer, modules }) =>
				id === layer.id || id === `${layer.id}-hook` || modules.some((mod) => mod.id === id)
		)?.layer.id;
	}

	async function pick(layer: Level, target?: string) {
		selected = layer;
		current = target ?? '';
		const id = target ?? `${subject.id}-${layer}`;
		history.replaceState(history.state, '', `#${id}`);
		await tick();
		const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
		document.getElementById(id)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
	}

	function fromHash() {
		const layer = layerFor(location.hash);
		if (layer) void pick(layer, location.hash.slice(1));
	}

	onMount(() => {
		if (layers[0] && !layers.some((l) => l.layer.id === selected)) selected = layers[0].layer.id;
		fromHash();
		addEventListener('hashchange', fromHash);
		return () => removeEventListener('hashchange', fromHash);
	});
</script>

<section class="subject" aria-labelledby="subject-{subject.id}">
	<!-- The page title above already names the course; this keeps the section named for screen readers. -->
	<h2 id="subject-{subject.id}" class="sr-only">{subject.title}</h2>

	<div class="layout">
		<div class="side">
			<CourseMenu subjectId={subject.id} {layers} {selected} {current} onpick={pick} />
		</div>
		<div class="main">
			{#each layers as { layer, modules }, i (layer.id)}
				<LayerSection
					subjectId={subject.id}
					{layer}
					index={i}
					{modules}
					hidden={layer.id !== selected}
				/>
			{/each}
		</div>
	</div>
</section>

<style>
	.subject {
		display: flex;
		flex-direction: column;
		gap: 18px;
		max-width: 1240px;
		margin: 0 auto 32px;
	}
	.layout {
		display: grid;
		grid-template-columns: 270px minmax(0, 1fr);
		align-items: start;
		gap: 22px;
	}
	.side {
		align-self: stretch;
	}
	.main {
		min-width: 0;
	}
	@media (max-width: 860px) {
		.layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 14px;
		}
	}
</style>
