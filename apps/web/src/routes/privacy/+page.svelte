<script lang="ts">
	import { m } from '#lib/i18n/messages.ts';
	import { business } from '#lib/site.ts';
	import { routes } from '#lib/routes.ts';
	import LegalPage from '#lib/legal/LegalPage.svelte';
</script>

<!-- DRAFT: have this reviewed before launch. Details come from src/lib/site.ts. -->
<LegalPage title={m.privacy()}>
	<p>
		This page explains what we{#if business.name !== 'Designed for Science'}
			({business.name}){/if} collect when you use Designed for Science, and why. We collect as little
		as we can.
	</p>
	<h2>Without an account</h2>
	<p>
		You can use the free lessons without signing in. Your progress and settings (language, light or
		dark theme) are kept only in your own browser. We do not send them to us.
	</p>
	<h2>With an account</h2>
	<ul>
		<li>
			<b>Your email address</b>, and your name if your Google account provides one: to sign you in.
		</li>
		<li>
			<b>Your lesson progress</b> (which steps you have seen and finished): to keep it on every device.
		</li>
		<li>A sign-in cookie, so you stay signed in. It is not used for anything else.</li>
	</ul>
	<h2>If you write to us</h2>
	<p>
		When you use the <a href={routes.contact()}>contact form</a>, we keep your message, the page it
		is about, and your email address (the one you type, or your account's if you are signed in), so
		we know who wrote, can answer you, and can fix the problem. Deleting your account removes your
		email address from these messages.
	</p>
	<h2>What we do not do</h2>
	<p>No advertising, no tracking across other websites, and we never sell your data.</p>
	<h2>Who else handles it</h2>
	<ul>
		<li>
			Your UPI app and bank, only if you choose to support us. They handle the payment; we see the
			amount and payment reference in our bank account, never your UPI PIN or bank details.
		</li>
		<li>Google, only if you choose "Continue with Google".</li>
		<li>Our email provider, to send your sign-in codes and pass your messages to our team.</li>
		<li>Our hosting provider, where the server and its database run.</li>
	</ul>
	<h2>Your choices</h2>
	<p>
		Signed in, open the account menu (top right) to <b>download your data</b> or
		<b>delete your account</b>. Deleting removes your email, progress and sign-ins. We keep records
		of support payments only as long as the law requires for accounting.
	</p>
	<h2>Children</h2>
	<p>
		Designed for Science is made for learners of all ages, including children. If you are under 18,
		please ask a parent or guardian before creating an account or paying anything.
	</p>
	<h2>Contact</h2>
	<p>
		Questions about your data: write to us through the <a href={routes.contact()}>contact form</a>.
	</p>
</LegalPage>
