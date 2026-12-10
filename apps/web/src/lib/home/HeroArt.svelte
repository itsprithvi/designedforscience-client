<script lang="ts">
	/*
	 * The home page's hero picture: the five courses as isometric blocks, each
	 * with its icon on top and its name below, linked to a "?" (curiosity) in
	 * the middle. Dots travel along the links and the blocks bob gently; with
	 * reduced motion everything stands still (app.css).
	 */
	import { siteText } from '#lib/i18n/site-text.ts';
	import type { SiteId } from '#lib/site.ts';
	import SubjectIcon from '#lib/layout/SubjectIcon.svelte';

	/** Faces of each block: top (light), left (mid), right (deep), and the icon colour. */
	const look: Record<SiteId, { top: string; left: string; right: string; icon: string }> = {
		math: { top: '#dbe8ff', left: '#93b4f8', right: '#5b84ea', icon: '#1d4ed8' },
		physics: { top: '#ffe4cc', left: '#fdae74', right: '#f2793f', icon: '#c2410c' },
		chemistry: { top: '#d3f5e6', left: '#7fdcb5', right: '#3fbf8c', icon: '#047857' },
		botany: { top: '#e6f6c9', left: '#b4de73', right: '#86c13d', icon: '#3f6212' },
		zoology: { top: '#ffdbe3', left: '#f9a1b4', right: '#ee6687', icon: '#be123c' }
	};

	const C = { x: 280, y: 214 };
	const S = 60; // half-width of a block's top
	const H = 38; // block height
	const blocks: { site: SiteId; x: number; y: number }[] = [
		{ site: 'math', x: 280, y: 62 },
		{ site: 'physics', x: 470, y: 158 },
		{ site: 'chemistry', x: 398, y: 322 },
		{ site: 'botany', x: 162, y: 322 },
		{ site: 'zoology', x: 90, y: 158 }
	];

	const top = (x: number, y: number) =>
		`${x},${y - S * 0.577} ${x + S},${y} ${x},${y + S * 0.577} ${x - S},${y}`;
	const left = (x: number, y: number) =>
		`${x - S},${y} ${x},${y + S * 0.577} ${x},${y + S * 0.577 + H} ${x - S},${y + H}`;
	const right = (x: number, y: number) =>
		`${x + S},${y} ${x},${y + S * 0.577} ${x},${y + S * 0.577 + H} ${x + S},${y + H}`;
	/** Lays a 24×24 icon flat on a block's top face. */
	const onTop = (x: number, y: number) => {
		const k = 1.75;
		const a = 0.866 * k,
			b = 0.5 * k,
			c = -0.866 * k,
			d = 0.5 * k;
		return `matrix(${a} ${b} ${c} ${d} ${x - (a + c) * 12} ${y - (b + d) * 12})`;
	};
</script>

<svg
	class="art"
	viewBox="0 0 560 460"
	role="img"
	aria-label={blocks.map((b) => siteText(b.site).subject()).join(', ')}
>
	<defs>
		<radialGradient id="hero-core" cx="50%" cy="40%" r="60%">
			<stop offset="0%" stop-color="#a78bfa" />
			<stop offset="100%" stop-color="#6366f1" />
		</radialGradient>
		<radialGradient id="hero-halo">
			<stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.28" />
			<stop offset="100%" stop-color="#8b5cf6" stop-opacity="0" />
		</radialGradient>
	</defs>

	<!-- Links from the middle to every course, with a dot travelling along each. -->
	{#each blocks as b, i (b.site)}
		<line class="link" x1={C.x} y1={C.y} x2={b.x} y2={b.y + H / 2} />
		<circle class="pulse" r="4" fill={look[b.site].right}>
			<animateMotion
				dur="3.2s"
				begin="{i * 0.45}s"
				repeatCount="indefinite"
				path="M{C.x},{C.y} L{b.x},{b.y + H / 2}"
			/>
		</circle>
	{/each}

	<!-- Curiosity in the middle. -->
	<circle cx={C.x} cy={C.y} r="78" fill="url(#hero-halo)" />
	<circle class="ring" cx={C.x} cy={C.y} r="46" />
	<circle cx={C.x} cy={C.y} r="34" fill="url(#hero-core)" />
	<text class="q" x={C.x} y={C.y + 12} text-anchor="middle">?</text>

	{#each blocks as b, i (b.site)}
		{@const l = look[b.site]}
		<g class="block" style:animation-delay="{i * 0.6}s">
			<ellipse class="shadow" cx={b.x} cy={b.y + S * 0.577 + H + 6} rx={S * 0.8} ry="7" />
			<polygon points={left(b.x, b.y)} fill={l.left} />
			<polygon points={right(b.x, b.y)} fill={l.right} />
			<polygon points={top(b.x, b.y)} fill={l.top} />
			<g transform={onTop(b.x, b.y)} style:color={l.icon}>
				<SubjectIcon site={b.site} size={24} />
			</g>
			<text class="label" x={b.x} y={b.y + S * 0.577 + H + 28} text-anchor="middle">
				{siteText(b.site).subject()}
			</text>
		</g>
	{/each}
</svg>

<style>
	.art {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}
	.link {
		stroke: var(--line-strong);
		stroke-width: 1.5;
		stroke-dasharray: 5 6;
		animation: flow 1.6s linear infinite;
	}
	@keyframes flow {
		to {
			stroke-dashoffset: -22;
		}
	}
	.ring {
		fill: none;
		stroke: #8b5cf6;
		stroke-width: 1.5;
		stroke-dasharray: 4 5;
		opacity: 0.6;
		transform-origin: 280px 214px;
		animation: spin 18s linear infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	.q {
		fill: #fff;
		font-size: 36px;
		font-weight: 800;
	}
	.block {
		animation: bob 4.8s ease-in-out infinite;
	}
	@keyframes bob {
		50% {
			transform: translateY(-6px);
		}
	}
	.shadow {
		fill: rgb(15 23 42 / 0.08);
	}
	.label {
		fill: var(--ink);
		font-size: 16px;
		font-weight: 700;
	}
	:global([data-theme='dark']) .shadow {
		fill: rgb(0 0 0 / 0.35);
	}
	@media (prefers-reduced-motion: reduce) {
		.pulse {
			display: none;
		}
	}
	:global([data-motion='reduce']) .pulse {
		display: none;
	}
</style>
