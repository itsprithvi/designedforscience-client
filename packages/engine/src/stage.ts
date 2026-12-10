import { diffScenes, interpolate } from './diff';
import { ease, phase, timing } from './motion';
import { applyPlacement } from './placement';
import { svg } from './svg';
import type { Entity, Registry, Scene } from './types';

export interface StageOptions {
	registry: Registry;
	/** viewBox width/height in scene units. */
	width?: number;
	height?: number;
	/** Skip tweens (also forced on when the user prefers reduced motion). */
	reducedMotion?: boolean;
}

interface Live {
	group: SVGGElement;
	entity: Entity;
}

/**
 * Owns one `<svg>` and shows scenes. `show(next)` diffs against the current
 * scene and animates: exiting entities fade out, changed ones tween their
 * props, new ones fade/scale in (staggered).
 */
export class Stage {
	readonly root: SVGSVGElement;
	private registry: Registry;
	private live = new Map<string, Live>();
	private current: Scene | null = null;
	private frame = 0;
	private reducedMotion: boolean;
	private finish: (() => void) | null = null;

	constructor(host: HTMLElement, opts: StageOptions) {
		this.registry = opts.registry;
		const w = opts.width ?? 800;
		const h = opts.height ?? 450;
		this.reducedMotion =
			opts.reducedMotion ??
			(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
		this.root = svg('svg', {
			viewBox: `0 0 ${w} ${h}`,
			class: 'dfm-stage',
			role: 'img',
			preserveAspectRatio: 'xMidYMid meet'
		});
		host.append(this.root);
	}

	/** Show a scene. Resolves when the transition finishes. */
	show(next: Scene, { animate = true } = {}): Promise<void> {
		this.cancel();
		const prev = this.current;
		this.current = next;
		const d = diffScenes(prev, next);

		const prevEntities = prev?.entities ?? {};
		const exiting = d.exit.map((id) => this.live.get(id)!).filter(Boolean);
		d.exit.forEach((id) => this.live.delete(id));

		for (const id of d.enter) {
			const group = svg('g', { 'data-id': id, 'data-type': next.entities[id]!.type });
			this.root.append(group);
			this.live.set(id, { group, entity: next.entities[id]! });
		}
		// Keep DOM order = scene order so later entities paint on top. Only move
		// groups that are out of place: moving a node blurs it, which would drop
		// keyboard focus from a handle the learner is nudging.
		const leaving = new Set<Element>(exiting.map((l) => l.group));
		let before: Element | null = null;
		for (const id of Object.keys(next.entities)) {
			const g = this.live.get(id)!.group;
			let expected: Element | null = before
				? before.nextElementSibling
				: this.root.firstElementChild;
			while (expected && leaving.has(expected)) expected = expected.nextElementSibling;
			if (expected !== g)
				this.root.insertBefore(g, before ? before.nextElementSibling : this.root.firstElementChild);
			before = g;
		}

		if (!animate || this.reducedMotion || !prev) {
			exiting.forEach((l) => l.group.remove());
			for (const [id, e] of Object.entries(next.entities)) this.draw(id, e, 1);
			if (!prev && animate && !this.reducedMotion) return this.run(d.enter, [], [], {}, next, 0, 0);
			return Promise.resolve();
		}

		const hasExit = exiting.length > 0;
		const hasMove = d.move.length > 0;
		const exitDur = hasExit ? timing.exit : 0;
		const moveDur = hasMove ? timing.move : 0;
		return this.run(d.enter, d.move, exiting, prevEntities, next, exitDur, moveDur);
	}

	/** Re-run the entry animation of the current scene from blank. */
	replay(): Promise<void> {
		const scene = this.current;
		if (!scene) return Promise.resolve();
		this.clear();
		return this.show(scene);
	}

	clear() {
		this.cancel();
		this.live.forEach((l) => l.group.remove());
		this.live.clear();
		this.current = null;
	}

	destroy() {
		this.clear();
		this.root.remove();
	}

	private run(
		enter: string[],
		move: string[],
		exiting: Live[],
		prevEntities: Record<string, Entity>,
		next: Scene,
		exitDur: number,
		moveDur: number
	): Promise<void> {
		const enterStart = exitDur + moveDur * 0.6;
		// Stagger entries, but cap the whole cascade so a 100-item scene still lands quickly.
		const stagger = Math.min(timing.stagger, timing.staggerBudget / Math.max(1, enter.length - 1));
		const total = enterStart + timing.enter + stagger * Math.max(0, enter.length - 1);
		enter.forEach((id) => this.setVisual(this.live.get(id)!.group, 0, 0.92));

		return new Promise((resolve) => {
			const t0 = performance.now();
			this.finish = () => {
				exiting.forEach((l) => l.group.remove());
				for (const [id, e] of Object.entries(next.entities)) this.draw(id, e, 1);
				this.finish = null;
				resolve();
			};
			const tick = (now: number) => {
				const el = now - t0;
				const te = ease.out(phase(el, 0, exitDur));
				exiting.forEach((l) => this.setVisual(l.group, 1 - te, 1));

				const tm = ease.inOut(phase(el, exitDur, moveDur));
				for (const id of move) {
					this.draw(id, interpolate(prevEntities[id]!, next.entities[id]!, tm), 1);
				}
				enter.forEach((id, i) => {
					const tn = phase(el, enterStart + i * stagger, timing.enter);
					if (tn > 0) this.draw(id, next.entities[id]!, 1);
					this.setVisual(this.live.get(id)!.group, ease.out(tn), 0.92 + 0.08 * ease.back(tn));
				});

				if (el >= total) this.finish?.();
				else this.frame = requestAnimationFrame(tick);
			};
			this.frame = requestAnimationFrame(tick);
		});
	}

	private cancel() {
		cancelAnimationFrame(this.frame);
		this.finish?.();
	}

	private draw(id: string, entity: Entity, opacity: number) {
		const live = this.live.get(id);
		if (!live) return;
		live.entity = entity;
		const renderer = this.registry[entity.type];
		if (!renderer) throw new Error(`No renderer registered for entity type "${entity.type}"`);
		live.group.replaceChildren();
		renderer.render(live.group, entity);
		applyPlacement(live.group, entity);
		if (opacity === 1) this.setVisual(live.group, 1, 1);
	}

	private setVisual(g: SVGGElement, opacity: number, scale: number) {
		g.style.opacity = String(opacity);
		g.style.transformBox = 'fill-box';
		g.style.transformOrigin = 'center';
		g.style.transform = scale === 1 ? '' : `scale(${scale})`;
	}
}
