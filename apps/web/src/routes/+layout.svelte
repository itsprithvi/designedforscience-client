<script lang="ts">
	import '#lib/styles/app.css';
	import { onMount } from 'svelte';
	import { fontsFor } from '#lib/i18n/fonts.ts';
	import { lang, startLocale } from '#lib/i18n/locale.svelte.ts';
	import Topbar from '#lib/layout/Topbar.svelte';
	import Footer from '#lib/layout/Footer.svelte';
	import SignInDialog from '#lib/account/SignInDialog.svelte';
	import { session } from '#lib/account/session.svelte.ts';
	import { currentSite } from '#lib/courses.ts';
	import faviconScience from '#lib/assets/favicon-science.svg';
	import faviconMath from '#lib/assets/favicon-math.svg';
	import faviconPhysics from '#lib/assets/favicon-physics.svg';
	import faviconChemistry from '#lib/assets/favicon-chemistry.svg';
	import faviconBotany from '#lib/assets/favicon-botany.svg';
	import faviconZoology from '#lib/assets/favicon-zoology.svg';
	import type { LayoutProps } from './$types';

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

	// Colours follow the course (tokens.css). app.html sets this before the
	// first paint; this keeps it right when moving between courses.
	$effect(() => {
		if (site) document.documentElement.dataset.site = site;
		else delete document.documentElement.dataset.site;
	});

	onMount(() => {
		void startLocale();
		void session.start();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link rel="stylesheet" href={fonts.href} />
</svelte:head>

<!-- Messages are read once per render, so a language change re-renders everything. -->
{#key lang.current}
	<div class="app" style:font-family={fonts.stack} style:--font-mono={fonts.mono}>
		<Topbar />
		<main>
			{@render children()}
		</main>
		<Footer />
	</div>
	<SignInDialog />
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
