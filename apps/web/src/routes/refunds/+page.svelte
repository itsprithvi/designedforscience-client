<script lang="ts">
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
	import LegalPage from '#lib/legal/LegalPage.svelte';
</script>

<!-- DRAFT: have this reviewed before launch. Owner's decision: support payments are not refundable. -->
<LegalPage title={m.refunds()}>
	<p>
		Everything on Designed for Science is free. Payments made to <a href={routes.support()}>
			support us
		</a> are voluntary gifts: they do not buy or unlock anything.
	</p>
	<h2>No refunds</h2>
	<p>
		Because support is a voluntary gift, <b>support payments are final and are not refunded</b>.
		Please check the amount before you pay.
	</p>
	<h2>Failed payments</h2>
	<p>
		If a payment fails but money left your account, it was never received by us: your bank or UPI
		app reverses it automatically under the Reserve Bank of India's rules, usually within a few
		working days. If it does not come back, contact your bank or UPI app with the transaction
		reference. You can also write to us through the <a href={routes.contact()}>contact form</a> (choose
		"Payments and support") and we will help you check.
	</p>
	<h2>Cancellations</h2>
	<p>
		There is nothing to cancel: there are no subscriptions, and support never repeats by itself.
	</p>
</LegalPage>
