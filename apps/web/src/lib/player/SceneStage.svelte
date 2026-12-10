<script lang="ts">
	/*
	 * Hosts one engine Stage. When the step has a drag or tap interaction it
	 * also makes the named scene entities grabbable / tappable, by pointer and
	 * by keyboard (Tab to focus, arrows to nudge, Enter/Space to tap).
	 */
	import { onMount, untrack } from 'svelte';
	import { Stage, type Scene } from '@dfs/engine';
	import { registry, tapped, type Interact, type Vars } from '@dfs/content';
	import { dragValues, nudgeValues } from './drag.ts';
	import { prefersReducedMotion } from '#lib/state/theme.svelte.ts';

	let {
		scene,
		label,
		replayToken = 0,
		animate = true,
		interact,
		vars,
		onvars,
		ontap,
		onshown
	}: {
		scene: Scene;
		label: string;
		/** False for live updates (sliders, drags): redraw at once instead of tweening. */
		animate?: boolean;
		/** Increment to replay the current scene. */
		replayToken?: number;
		interact?: Interact;
		vars?: Vars;
		/** A handle was dragged / nudged: new variable values. */
		onvars?: (values: Record<string, number>) => void;
		/** A tap target was tapped (or activated with Enter/Space). */
		ontap?: (id: string) => void;
		/** The scene has finished drawing (after its animation, if any). */
		onshown?: () => void;
	} = $props();

	let host: HTMLDivElement;
	let stage: Stage | undefined = $state();

	const drag = $derived(interact?.kind === 'drag' ? interact : undefined);
	const tap = $derived(interact?.kind === 'tap' ? interact : undefined);
	const interactive = $derived(Boolean(drag || tap));

	onMount(() => {
		stage = new Stage(host, {
			registry,
			width: 800,
			height: 450,
			reducedMotion: prefersReducedMotion()
		});
		return () => stage?.destroy();
	});

	// Only the latest drawing counts as "shown": starting a new one finishes
	// the old one early, and that must not count for the new scene.
	let shows = 0;
	$effect(() => {
		const id = ++shows;
		void stage?.show(scene, { animate }).then(() => {
			if (id === shows) onshown?.();
		});
		// Entity groups exist as soon as show() starts, so they can be marked now.
		untrack(markTargets);
	});

	$effect(() => {
		if (replayToken > 0)
			untrack(() => {
				const id = ++shows;
				void stage?.replay().then(() => {
					markTargets();
					if (id === shows) onshown?.();
				});
			});
	});

	const group = (id: string) =>
		stage?.root.querySelector<SVGGElement>(`g[data-id="${CSS.escape(id)}"]`) ?? null;

	/** Give every handle / tap target focus, a role and a name. */
	function markTargets() {
		if (!stage) return;
		// Only un-mark groups that stopped being targets: removing tabindex from the
		// focused handle would blur it mid-nudge.
		const keep = new Set([...(drag?.handles.map((h) => h.target) ?? []), ...(tap?.targets ?? [])]);
		for (const g of stage.root.querySelectorAll('g.dfm-handle, g.dfm-tappable')) {
			if (keep.has(g.getAttribute('data-id') ?? '')) continue;
			g.classList.remove('dfm-handle', 'dfm-tappable', 'dfm-picked');
			g.removeAttribute('tabindex');
			g.removeAttribute('role');
		}
		for (const h of drag?.handles ?? []) {
			const g = group(h.target);
			if (!g) continue;
			g.classList.add('dfm-handle');
			g.setAttribute('tabindex', '0');
			g.setAttribute('role', 'button');
			g.setAttribute('aria-roledescription', 'draggable');
			g.setAttribute('aria-label', h.label);
		}
		if (tap) {
			const picked = tapped(vars?.[tap.key]);
			for (const id of tap.targets) {
				const g = group(id);
				if (!g) continue;
				g.classList.add('dfm-tappable');
				g.classList.toggle('dfm-picked', picked.includes(id));
				g.setAttribute('tabindex', '0');
				g.setAttribute('role', 'button');
				g.setAttribute('aria-label', g.textContent?.trim() || id);
				if (tap.mode === 'many') g.setAttribute('aria-pressed', String(picked.includes(id)));
			}
		}
	}

	$effect(() => {
		void vars;
		void interact;
		untrack(markTargets);
	});

	const targetOf = (el: EventTarget | null) =>
		(el as Element | null)?.closest?.('g[data-id]')?.getAttribute('data-id') ?? null;

	function scenePoint(e: PointerEvent) {
		const ctm = stage!.root.getScreenCTM();
		if (!ctm) return null;
		const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
		return { x: p.x, y: p.y };
	}

	let dragging: { handle: NonNullable<typeof drag>['handles'][number]; pointer: number } | null =
		null;

	function onpointerdown(e: PointerEvent) {
		const id = targetOf(e.target);
		const handle = drag?.handles.find((h) => h.target === id);
		if (!handle || !stage) return;
		e.preventDefault();
		stage.root.setPointerCapture(e.pointerId);
		dragging = { handle, pointer: e.pointerId };
		group(handle.target)?.classList.add('dfm-grabbing');
	}

	function onpointermove(e: PointerEvent) {
		if (!dragging || e.pointerId !== dragging.pointer) return;
		const p = scenePoint(e);
		if (p) onvars?.(dragValues(dragging.handle, p));
	}

	function onpointerup(e: PointerEvent) {
		if (!dragging || e.pointerId !== dragging.pointer) return;
		group(dragging.handle.target)?.classList.remove('dfm-grabbing');
		dragging = null;
	}

	function onclick(e: MouseEvent) {
		const id = targetOf(e.target);
		if (tap && id && tap.targets.includes(id)) ontap?.(id);
	}

	function onkeydown(e: KeyboardEvent) {
		const id = targetOf(e.target);
		if (!id) return;
		if (tap?.targets.includes(id) && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			e.stopPropagation();
			ontap?.(id);
			return;
		}
		const handle = drag?.handles.find((h) => h.target === id);
		if (!handle || !vars) return;
		const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[
			e.key
		];
		if (!d) return;
		// Arrow keys move the handle here instead of changing the lesson step.
		e.preventDefault();
		e.stopPropagation();
		onvars?.(nudgeValues(handle, vars, d[0], d[1]));
	}
</script>

<!-- Pointer and key handlers act on the focusable handles/targets inside; the
     wrapper itself is only a container. -->
<div
	class="stage math-ltr"
	class:interactive
	bind:this={host}
	role={interactive ? 'group' : 'img'}
	aria-label={label}
	{onpointerdown}
	{onpointermove}
	{onpointerup}
	onpointercancel={onpointerup}
	{onclick}
	{onkeydown}
></div>

<style>
	.stage {
		width: 100%;
		aspect-ratio: 16 / 9;
		max-height: 100%;
	}
	.stage :global(.dfm-handle) {
		cursor: grab;
		touch-action: none;
		outline: none;
	}
	.stage :global(.dfm-handle.dfm-grabbing) {
		cursor: grabbing;
	}
	.stage :global(.dfm-tappable) {
		cursor: pointer;
		outline: none;
	}
	.stage :global(.dfm-handle:hover),
	.stage :global(.dfm-tappable:hover) {
		filter: drop-shadow(0 0 3px var(--brand));
	}
	.stage :global(.dfm-handle:focus-visible),
	.stage :global(.dfm-tappable:focus-visible) {
		filter: drop-shadow(0 0 2px var(--brand)) drop-shadow(0 0 4px var(--brand));
	}
	.stage :global(.dfm-picked) {
		filter: drop-shadow(0 0 3px var(--tone-result));
	}
</style>
