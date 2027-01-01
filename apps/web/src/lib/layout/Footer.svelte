<script lang="ts">
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
	import { business, isPlaceholder } from '#lib/site.ts';
</script>

<footer>
	<nav>
		<a href={routes.privacy()}>{m.privacy()}</a>
		<a href={routes.terms()}>{m.terms()}</a>
		<a href={routes.refunds()}>{m.refunds()}</a>
	</nav>
	<p>© {new Date().getFullYear()} {isPlaceholder(business.name) ? m.brand() : business.name}</p>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		max-width: 1600px;
		margin: 24px auto 0;
		padding: 18px 20px 28px;
		border-top: 1px solid var(--line);
		color: var(--muted);
		font-size: 12px;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}
	a {
		color: inherit;
	}
	p {
		margin: 0;
	}
	@media (max-width: 860px) {
		footer {
			padding-bottom: 96px;
		}
	}
</style>
