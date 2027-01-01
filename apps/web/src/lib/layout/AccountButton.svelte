<script lang="ts">
	import { m } from '#lib/i18n/messages.ts';
	import { routes } from '#lib/routes.ts';
</script>

<a
	class="control control--icon gear"
	href={routes.settings()}
	aria-label={m.settings()}
	title={m.settings()}
>
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="12" cy="12" r="3.2" />
		<path
			d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.5 7.5 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 2.6-1.5l2.4 1 2-3.4z"
		/>
	</svg>
</a>

<style>
	.gear {
		display: grid;
		place-items: center;
		color: var(--ink);
	}
	.gear svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linejoin: round;
	}
</style>
