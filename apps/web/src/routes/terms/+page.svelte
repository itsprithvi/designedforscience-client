<script lang="ts">
	import { m } from '#lib/i18n/messages.ts';
	import { business, isPlaceholder } from '#lib/site.ts';
	import { routes } from '#lib/routes.ts';
	import LegalPage from '#lib/legal/LegalPage.svelte';
</script>

<!-- DRAFT: have this reviewed before launch. Details come from src/lib/site.ts. -->
<LegalPage title={m.terms()}>
	<p>
		These terms apply to Designed for Science (its math, physics, chemistry, botany and zoology
		courses){#if business.name !== 'Designed for Science'}, run by {business.name}{/if}. By using
		the site you agree to them.
	</p>
	<h2>Free for everyone</h2>
	<p>
		Every lesson, puzzle, quiz and case study is free. The puzzles, each course's first lesson, the
		case studies and the first steps of every lesson are open without an account. To go further in a
		course and take quizzes, you sign in (free), so we can keep your place and progress.
	</p>
	<h2>Your account</h2>
	<p>An account belongs to one person. Please keep your sign-in to yourself.</p>
	<h2>Supporting us</h2>
	<p>
		You may choose to <a href={routes.support()}>support us</a> with a payment by UPI. Support is a
		voluntary gift: it does not buy or unlock anything. Amounts are in Indian rupees. Support
		payments are final and not refundable; see the
		<a href={routes.refunds()}>refund policy</a>.
	</p>
	<h2>Using the content</h2>
	<p>
		The lessons are for your own learning, and for teaching your own students or children. Please
		don't copy, resell or republish them.
	</p>
	<h2>Changes</h2>
	<p>
		We may improve or change lessons and these terms. Important changes will be shown on the site.
	</p>
	<h2>Contact</h2>
	<p>
		Write to us through the <a href={routes.contact()}>
			contact form
		</a>.{#if !isPlaceholder(business.address)}
			{business.name}, {business.address}.{/if}
	</p>
</LegalPage>
