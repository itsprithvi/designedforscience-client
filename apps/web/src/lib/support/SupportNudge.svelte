<script lang="ts">
	/* A quiet "buy us a chai" line, shown after a quiz. Never blocks anything. */
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
</script>

<a class="nudge" href={routes.support()}>
	<span aria-hidden="true">☕</span>
	{m.support_nudge()}
	<span class="arrow" aria-hidden="true">→</span>
</a>

<style>
	.nudge {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 10px 14px;
		color: var(--muted);
		font-size: 13px;
		text-decoration: none;
		border: 1.5px dashed var(--line);
		border-radius: var(--radius);
	}
	.nudge:hover {
		color: var(--ink);
		border-color: var(--line-strong);
	}
</style>
