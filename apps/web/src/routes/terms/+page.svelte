<script lang="ts">
	import { m } from '#lib/i18n/messages.ts';
	import { business, isPlaceholder } from '#lib/site.ts';
	import LegalPage from '#lib/legal/LegalPage.svelte';
</script>

<LegalPage title={m.terms()}>
	<p>
		These terms apply to Designed for Science (its math, physics, chemistry, botany and zoology
		courses){#if business.name !== 'Designed for Science'}, run by {business.name}{/if}. By using
		the site you agree to them.
	</p>
	<h2>Free for everyone</h2>
	<p>
		Every lesson, puzzle, quiz and case study is free and open to all — no account or sign-in
		required.
	</p>
	<h2>Using the content</h2>
	<p>
		The lessons are for your own learning, and for teaching your own students or children. Please
		don't copy, resell or republish them.
	</p>
	<h2>Changes</h2>
	<p>We may improve or change lessons and these terms. Important changes will be shown on the site.</p>
	{#if !isPlaceholder(business.address)}
		<h2>Contact</h2>
		<p>{business.name}, {business.address}.</p>
	{/if}
</LegalPage>
