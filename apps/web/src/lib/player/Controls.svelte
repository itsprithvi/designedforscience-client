<script lang="ts">
	/* Slider(s) or a toggle under the stage, bound to the step's variables. */
	import type { Interact, Vars } from '@dfs/content';
	import { plainText, richText } from '@dfs/kit-math-2d';
	import { m } from '#lib/i18n/messages.ts';

	let {
		spec,
		vars,
		hint = null,
		onchange
	}: {
		spec: Exclude<Interact, { kind: 'input' }>;
		vars: Vars;
		/** Hint after a wrong tap. */
		hint?: string | null;
		onchange: (key: string, value: number | string, source: 'slider' | 'toggle') => void;
	} = $props();
</script>

<div class="controls" role="group" aria-label={m.controls()}>
	<span class="tag">{m.controls()}</span>
	{#if spec.kind === 'slider'}
		{#each spec.controls as c (c.key)}
			<label class="slider">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				<span class="name">{@html richText(c.label)}</span>
				{#if c.snaps}
					{@const stops = c.snaps}
					<!-- Moves stop by stop through the allowed values. -->
					<input
						type="range"
						aria-label={plainText(c.label)}
						aria-valuetext={String(vars[c.key])}
						min={0}
						max={stops.length - 1}
						step={1}
						value={Math.max(0, stops.indexOf(Number(vars[c.key])))}
						oninput={(e) =>
							onchange(c.key, stops[Number(e.currentTarget.value)] ?? c.value, 'slider')}
					/>
				{:else}
					<input
						type="range"
						aria-label={plainText(c.label)}
						min={c.min}
						max={c.max}
						step={c.step}
						value={vars[c.key]}
						oninput={(e) => onchange(c.key, Number(e.currentTarget.value), 'slider')}
					/>
				{/if}
				<output class="value math-ltr">{vars[c.key]}</output>
			</label>
		{/each}
	{:else if spec.kind === 'drag'}
		<p class="how">{m.drag_hint({ name: spec.handles.map((h) => h.label).join(' / ') })}</p>
	{:else if spec.kind === 'tap'}
		<p class="how">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<b>{@html richText(spec.label)}</b>
			<span class="keys">{m.tap_keys()}</span>
		</p>
		{#if hint}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<p class="hint" role="status">{@html richText(hint)}</p>
		{/if}
	{:else}
		<div class="toggle" role="radiogroup" aria-label={spec.label ?? m.controls()}>
			{#each spec.options as o (o.value)}
				<button
					role="radio"
					aria-checked={vars[spec.key] === o.value}
					aria-label={plainText(o.label)}
					class:on={vars[spec.key] === o.value}
					onclick={() => onchange(spec.key, o.value, 'toggle')}
				>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					{@html richText(o.label)}
				</button>
			{/each}
		</div>
	{/if}
</div>

<style>
	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px 18px;
		margin-top: 10px;
		padding: 10px 12px;
		border: 1px solid var(--line-strong);
		border-radius: 10px;
		background: var(--card);
	}
	.tag {
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--violet-ink);
	}
	.slider {
		display: flex;
		align-items: center;
		gap: 10px;
		flex: 1 1 220px;
	}
	.name {
		font-weight: 600;
		white-space: nowrap;
	}
	input[type='range'] {
		flex: 1;
		accent-color: var(--brand);
		min-width: 100px;
	}
	.value {
		min-width: 2.5ch;
		font-weight: 700;
		text-align: end;
	}
	.how {
		margin: 0;
		font-size: 13px;
	}
	.keys {
		display: block;
		color: var(--muted);
		font-size: 11px;
	}
	.hint {
		flex-basis: 100%;
		margin: 0;
		color: var(--tone-error);
	}
	.toggle {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.toggle button {
		padding: 6px 12px;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		background: var(--sheet);
		cursor: pointer;
	}
	.toggle button.on {
		border-color: var(--brand);
		background: var(--brand-soft);
		box-shadow: var(--pop-shadow);
		font-weight: 700;
	}
</style>
