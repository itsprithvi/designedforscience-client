<script lang="ts">
	import '#lib/styles/app.css';
	import { fontsFor } from '#lib/i18n/fonts.ts';
	import { lang, startLocale } from '#lib/i18n/locale.svelte.ts';
	import Topbar from '#lib/layout/Topbar.svelte';
	import Footer from '#lib/layout/Footer.svelte';
	import { currentSite } from '#lib/courses.ts';
	import faviconScience from '#lib/assets/favicon-science.svg';
	import faviconMath from '#lib/assets/favicon-math.svg';
	import faviconPhysics from '#lib/assets/favicon-physics.svg';
	import faviconChemistry from '#lib/assets/favicon-chemistry.svg';
	import faviconBotany from '#lib/assets/favicon-botany.svg';
	import faviconZoology from '#lib/assets/favicon-zoology.svg';
	import type { LayoutProps } from './$types';
	import { onMount } from 'svelte';

	let { children }: LayoutProps = $props();

	const fonts = $derived(fontsFor(lang.current));
	const site = $derived(currentSite());
	const favicons = {
		math: faviconMath,
		physics: faviconPhysics,
		chemistry: faviconChemistry,
		botany: faviconBotany,
		zoology: faviconZoology
	};
	const favicon = $derived(site ? favicons[site] : faviconScience);

	$effect(() => {
		if (site) document.documentElement.dataset.site = site;
		else delete document.documentElement.dataset.site;
	});

	onMount(() => {
		void startLocale();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link rel="stylesheet" href={fonts.href} />
</svelte:head>

{#key lang.current}
	<div class="app" style:font-family={fonts.stack} style:--font-mono={fonts.mono}>
		<Topbar />
		<main>
			{@render children()}
		</main>
		<Footer />
	</div>
{/key}

<style>
	main {
		padding: 20px;
	}
	@media (max-width: 720px) {
		main {
			padding: 12px;
		}
	}
</style>
