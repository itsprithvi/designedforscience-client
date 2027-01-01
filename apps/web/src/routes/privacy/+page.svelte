<script lang="ts">
	import { m } from '#lib/i18n/messages.ts';
	import { business } from '#lib/site.ts';
	import LegalPage from '#lib/legal/LegalPage.svelte';
</script>

<LegalPage title={m.privacy()}>
	<p>
		This page explains what we{#if business.name !== 'Designed for Science'}
			({business.name}){/if} collect when you use Designed for Science, and why. We collect as
		little as we can.
	</p>
	<h2>What we collect</h2>
	<p>
		We collect nothing. There are no accounts, no sign-in, and no contact form. Your progress and
		settings (language, light or dark theme) are saved only in your own browser and never sent to us.
	</p>
	<h2>What we do not do</h2>
	<p>No advertising, no tracking, no analytics, and we never sell your data.</p>
	<h2>Third parties</h2>
	<ul>
		<li>
			<b>Cloudflare</b> — hosts the site. They may log your IP address and request metadata as part
			of normal server operation, subject to their own privacy policy.
		</li>
		<li>
			<b>Google Fonts</b> — serves the typefaces used on the site. Your browser fetches them
			directly from Google when you visit.
		</li>
	</ul>
	<h2>Children</h2>
	<p>
		Designed for Science is made for learners of all ages, including children. Because we collect no
		personal data, there is nothing extra to do for younger learners.
	</p>
</LegalPage>
