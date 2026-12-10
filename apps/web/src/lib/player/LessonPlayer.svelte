<script lang="ts">
	/*
	 * Lesson player: owns navigation, keyboard, replay and progress, and lays
	 * out three columns: the course outline; the picture card (step title and
	 * readouts, the picture, its controls, the step timeline and the control
	 * bar); and the explanation panel (Explain / Steps tabs).
	 */
	import { onMount, untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import {
		answeredVars,
		initialVars,
		resolveStep,
		tapped,
		type Lesson,
		type Vars
	} from '@dfs/content';
	import { m } from '#lib/i18n/messages.ts';
	import { baseLocale, getLocale } from '#lib/i18n/runtime.ts';
	import { tr } from '#lib/i18n/content.ts';
	import { plainText, richText } from '@dfs/kit-math-2d';
	import { progress } from '#lib/state/progress.svelte.ts';
	import { autoplay, stepMs, type Speed } from '#lib/state/autoplay.svelte.ts';
	import { nextHref, stepHref, type NextUp, type Place } from './place.ts';
	import ModuleOutline from './ModuleOutline.svelte';
	import CaseOutline from './CaseOutline.svelte';
	import LessonHeader from './LessonHeader.svelte';
	import MetricsHud from './MetricsHud.svelte';
	import SceneStage from './SceneStage.svelte';
	import PlayerBar from './PlayerBar.svelte';
	import Controls from './Controls.svelte';
	import StepTimeline from './StepTimeline.svelte';
	import ExplainPanel from './ExplainPanel.svelte';
	import ChapterIcon from './ChapterIcon.svelte';
	import { chapterName } from './chapters.ts';

	let {
		place,
		lesson,
		step,
		next
	}: {
		/** A course lesson (subject and module) or a case study. */
		place: Place;
		lesson: Lesson;
		step: number;
		/** What comes after this one, offered on the last step. */
		next?: NextUp;
	} = $props();

	// The course menu lists the whole course; it is drawn in the browser, not
	// copied into every pre-built page.
	let mounted = $state(false);
	// Autoplay pauses while the page is hidden (another tab, a locked phone):
	// lessons don't move on unseen, and pictures can't finish drawing there.
	let visible = $state(true);
	onMount(() => {
		mounted = true;
		const onVisibility = () => (visible = document.visibilityState === 'visible');
		onVisibility();
		document.addEventListener('visibilitychange', onVisibility);
		return () => document.removeEventListener('visibilitychange', onVisibility);
	});

	// In another language, a step whose explanation isn't translated yet shows in English.
	const english = $derived(getLocale() !== baseLocale && !tr().hasText(lesson.id, step));

	const current = $derived(lesson.steps[step - 1] ?? lesson.steps[0]);
	const total = $derived(lesson.steps.length);
	let replayToken = $state(0);
	const replay = () => replayToken++;

	// Control values per step, kept while the learner moves back and forth.
	let overrides = $state<Record<string, Vars>>({});
	const varsKey = $derived(`${lesson.id}:${step}`);
	// A question step opens already answered: lessons play straight through
	// (the questions are asked in the quizzes).
	const vars = $derived(overrides[varsKey] ?? answeredVars(current, initialVars(current)));
	const view = $derived(resolveStep(current, vars));
	let animate = $state(true);

	type Source = 'slider' | 'toggle' | 'reveal' | 'drag' | 'tap';

	function setVars(values: Record<string, number | string | boolean>, source: Source) {
		// Continuous controls redraw at once; discrete ones animate.
		animate = source !== 'slider' && source !== 'drag';
		overrides[varsKey] = { ...vars, ...values };
	}
	const setVar = (key: string, value: number | string | boolean, source: Source) =>
		setVars({ [key]: value }, source);

	// The last hint from a wrong tap, per step.
	let tapHint = $state<{ key: string; text: string } | null>(null);
	const hint = $derived(tapHint?.key === varsKey ? tapHint.text : null);

	function onTap(id: string) {
		const it = current.interact;
		if (it?.kind !== 'tap') return;
		if (it.answer && !it.answer.includes(id)) {
			const text =
				it.hints.find((h) => h.targets.includes(id))?.text ?? it.otherHint ?? m.try_again();
			tapHint = { key: varsKey, text };
			return;
		}
		tapHint = null;
		let value: string;
		let done: boolean;
		if (it.mode === 'many') {
			const before = tapped(vars[it.key]);
			const now = before.includes(id) ? before.filter((t) => t !== id) : [...before, id];
			value = now.join(',');
			done = Boolean(it.answer?.every((a) => now.includes(a)));
		} else {
			value = id;
			done = Boolean(it.answer?.includes(id));
		}
		setVars(done ? { [it.key]: value, revealed: true } : { [it.key]: value }, 'tap');
	}

	const go = (n: number) => {
		animate = true;
		if (n >= 1 && n <= total) void goto(stepHref(place, lesson.id, n), { reset: false });
	};

	// Autoplay: once this step's scene has finished drawing, wait the step's
	// time (reading time, scaled by the chosen speed), then move on. It never
	// waits for input: question steps open already answered. Any redraw (a
	// slider, a drag) starts the wait again, so exploring pauses it. The
	// countdown belongs to one step: moving (by autoplay, the arrows or the
	// keyboard) cancels it, and the next one starts only when the new step's
	// scene has drawn. It also pauses while the page is hidden.
	let shown = $state(0);
	/** The step (varsKey) whose scene has finished drawing. */
	let drawn = $state<string | null>(null);
	const onshown = () => {
		drawn = varsKey;
		shown++;
	};
	// Safety net: a picture whose drawing never reports back (the browser pauses
	// animation in some covered or background windows) still counts as drawn
	// after a few seconds; the longest entry animation takes about 1.5 s.
	$effect(() => {
		const key = varsKey;
		const timer = setTimeout(() => {
			if (drawn !== key) onshown();
		}, 4000);
		return () => clearTimeout(timer);
	});
	let countdown = $state<{ key: number; ms: number } | null>(null);
	let countdowns = 0;
	$effect(() => {
		void shown;
		const on = autoplay.on;
		const speed = autoplay.speed;
		const at = step;
		const ready = drawn === varsKey && visible;
		countdown = null;
		if (!on || !ready) return;
		// The last step has drawn: autoplay is finished, so ▶ shows again.
		if (at >= untrack(() => total)) {
			untrack(() => (autoplay.on = false));
			return;
		}
		const ms = stepMs(speed);
		countdown = { key: ++countdowns, ms };
		let retry: ReturnType<typeof setTimeout> | undefined;
		const timer = setTimeout(() => {
			go(at + 1);
			// If the move didn't happen (the browser can cancel a navigation that
			// overlaps another), start this step's countdown again rather than
			// sitting still.
			retry = setTimeout(() => {
				if (untrack(() => step) === at) shown++;
			}, 3000);
		}, ms);
		return () => {
			clearTimeout(timer);
			clearTimeout(retry);
		};
	});

	// Record the visit whenever the lesson or step changes. `untrack` stops the
	// effect from depending on the progress state it writes (which would loop).
	$effect(() => {
		const args = [lesson.id, lesson.version, step, total] as const;
		untrack(() => progress.visit(...args));
	});

	// Course menu drawer, for screens too narrow for the side panel.
	let drawer: HTMLDialogElement;
	let menuOpen = $state(false);
	const openMenu = () => {
		menuOpen = true;
		drawer.showModal();
	};
	const closeMenu = () => drawer?.close();
	// Close it once the learner picks a lesson.
	$effect(() => {
		void lesson.id;
		untrack(closeMenu);
	});

	// Every lesson opens with autoplay off: it plays only after the learner
	// presses ▶ Autoplay (or P), and only for that lesson.
	// Compared by lesson (in autoplay itself): the page is rebuilt for other
	// reasons too (a language change, a sign-in check, a members-only lesson
	// finishing loading), and that must not switch autoplay off mid-lesson.
	$effect(() => {
		const key = `${place.kind === 'case' ? place.site : place.subject.id}/${lesson.id}`;
		untrack(() => autoplay.open(key));
		return () => autoplay.close();
	});

	/** ▶ on the last step plays the lesson again from the start. */
	function togglePlay() {
		if (!autoplay.on && step === total && total > 1) {
			// Switch on only once step 1 is showing, or the finished last step
			// would switch it straight off again.
			animate = true;
			void goto(stepHref(place, lesson.id, 1), { reset: false }).then(() => (autoplay.on = true));
			return;
		}
		autoplay.toggle();
	}

	// Full screen: the picture card fills the screen (Esc leaves).
	let stageCard: HTMLElement;
	let fullscreen = $state(false);
	onMount(() => {
		const sync = () => (fullscreen = document.fullscreenElement === stageCard);
		document.addEventListener('fullscreenchange', sync);
		return () => document.removeEventListener('fullscreenchange', sync);
	});
	function toggleFullscreen() {
		if (document.fullscreenElement) void document.exitFullscreen();
		else void stageCard.requestFullscreen?.().catch(() => {});
	}

	/** On the last step, Next becomes what comes after the lesson. */
	const after = $derived(
		next && {
			href: nextHref(next),
			label:
				next.kind === 'case'
					? m.up_next_case()
					: next.kind === 'quiz'
						? m.take_quiz()
						: next.kind === 'module-quiz'
							? m.module_quiz()
							: m.up_next()
		}
	);

	function onkey(e: KeyboardEvent) {
		const t = e.target as HTMLElement | null;
		if (
			t?.closest('input, select, textarea, [contenteditable]') ||
			e.metaKey ||
			e.ctrlKey ||
			e.altKey
		)
			return;
		const rtl = document.documentElement.dir === 'rtl';
		if (e.key === 'ArrowRight') go(rtl ? step - 1 : step + 1);
		else if (e.key === 'ArrowLeft') go(rtl ? step + 1 : step - 1);
		else if (e.key === 'r' || e.key === 'R') replay();
		else if (e.key === 'p' || e.key === 'P') togglePlay();
		else return;
		e.preventDefault();
	}
</script>

<svelte:window onkeydown={onkey} />

<div class="player">
	<div class="outline">
		{#if !mounted}
			<!-- drawn after start-up -->
		{:else if place.kind === 'course'}
			<ModuleOutline subject={place.subject} module={place.module} currentId={lesson.id} />
		{:else}
			<CaseOutline currentId={lesson.id} />
		{/if}
	</div>

	<section class="centre">
		<button class="btn menu-btn" onclick={openMenu} aria-haspopup="dialog">
			<span aria-hidden="true">☰</span>
			{m.open_menu()}
		</button>
		<div class="stage-card" bind:this={stageCard}>
			<!-- The lesson's breadcrumb and title open the card, so all three columns are full-height cards. -->
			<div class="lesson-head">
				<LessonHeader {place} {lesson} stepCount={lesson.steps.length} />
			</div>
			<div class="stage-head">
				<div class="stage-title">
					<div class="kind">
						<span class="chapter">
							<ChapterIcon chapter={current.chapter} />{chapterName(current.chapter)}
						</span>
						<span class="of">{m.step_of({ step, total })}</span>
					</div>
					<!-- Lesson HTML is authored in this repo and validated at build time, never user input. -->
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<h2>{@html richText(current.title)}</h2>
				</div>
				{#if lesson.metrics.length}
					<MetricsHud metrics={lesson.metrics} values={view.metrics} />
				{/if}
			</div>
			<div class="stage-box">
				<SceneStage
					scene={view.scene}
					label={plainText(current.title)}
					{replayToken}
					{animate}
					interact={current.interact}
					{vars}
					onvars={(values: Record<string, number>) => setVars(values, 'drag')}
					ontap={onTap}
					{onshown}
				/>
			</div>
			{#if current.interact && current.interact.kind !== 'input'}
				<div class="controls">
					<Controls spec={current.interact} {vars} {hint} onchange={setVar} />
				</div>
			{/if}
			<div class="timeline-slot">
				<StepTimeline
					steps={lesson.steps}
					{step}
					{place}
					lessonId={lesson.id}
					playing={autoplay.on}
					{countdown}
				/>
			</div>
			<div class="bar-slot">
				<PlayerBar
					{step}
					{total}
					label={current.short}
					playing={autoplay.on}
					speed={autoplay.speed}
					{fullscreen}
					next={after}
					onspeed={(sp: Speed) => autoplay.setSpeed(sp)}
					ontoggle={togglePlay}
					onback={() => go(step - 1)}
					onnext={() => go(step + 1)}
					onreplay={replay}
					onfullscreen={toggleFullscreen}
				/>
			</div>
		</div>
	</section>

	<div class="side">
		<ExplainPanel {place} {lesson} {current} {step} {english} />
	</div>
</div>

<dialog
	class="drawer"
	bind:this={drawer}
	aria-label={m.open_menu()}
	onclose={() => (menuOpen = false)}
	onclick={(e) => e.target === drawer && closeMenu()}
>
	<div class="drawer__inner">
		<button class="btn drawer__close" onclick={closeMenu} aria-label={m.close_menu()}>✕</button>
		{#if menuOpen && place.kind === 'course'}
			<ModuleOutline subject={place.subject} module={place.module} currentId={lesson.id} drawer />
		{:else if menuOpen}
			<CaseOutline currentId={lesson.id} drawer />
		{/if}
	</div>
</dialog>

<style>
	/* Three columns: the course, the picture card, the explanation. */
	.player {
		display: grid;
		grid-template-columns: 280px minmax(0, 1fr) clamp(320px, 26vw, 400px);
		gap: 20px;
		max-width: 1680px;
		margin: 0 auto;
	}
	.centre {
		display: flex;
		flex-direction: column;
		gap: 14px;
		min-width: 0;
	}
	.side {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	/* The picture card: step title and readouts, the picture on a dotted
	   ground, its controls, the step timeline, then the control bar. */
	.stage-card {
		display: flex;
		flex-direction: column;
		background: var(--sheet);
		border: 1px solid var(--edge);
		border-radius: var(--radius-lg);
		box-shadow: var(--card-shadow);
		overflow: hidden;
	}
	.stage-card:fullscreen {
		border-radius: 0;
	}
	.lesson-head {
		padding: 16px 20px 14px;
		border-bottom: 1px solid var(--edge);
	}
	.lesson-head :global(h1) {
		font-size: clamp(20px, 1.9vw, 26px);
	}
	/* Full screen is for the picture: the lesson header steps aside. */
	.stage-card:fullscreen .lesson-head {
		display: none;
	}
	.stage-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 16px;
		padding: 14px 20px 6px;
	}
	.stage-title {
		min-width: 0;
	}
	.kind {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 6px;
	}
	.chapter {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		color: var(--brand);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		background: color-mix(in srgb, var(--grad-from) 12%, var(--sheet));
		border-radius: 999px;
	}
	.chapter :global(svg) {
		width: 14px;
		height: 14px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.of {
		color: var(--muted);
		font-size: 13px;
		font-weight: 600;
	}
	h2 {
		margin: 0;
		font-size: 22px;
		font-weight: 800;
		line-height: 1.25;
		letter-spacing: -0.015em;
	}
	.stage-head :global(.hud) {
		flex: none;
		justify-content: flex-end;
		max-width: 55%;
	}
	.stage-box {
		width: 100%;
		max-width: calc(50vh * 16 / 9);
		margin: 0 auto;
		padding: 8px 16px;
	}
	.controls {
		padding: 4px 16px 8px;
	}
	.timeline-slot {
		padding: 12px 12px 4px;
		border-top: 1px solid var(--edge);
	}
	.bar-slot {
		border-top: 1px solid var(--edge);
		background: var(--sheet);
	}

	/* Wide, tall-enough screens: the lesson fits the window; nothing scrolls
	   but the course menu and the explanation panel. The picture takes the
	   free space in the middle. */
	@media (min-width: 1081px) and (min-height: 620px) {
		.player {
			height: calc(100dvh - var(--topbar-h) - 40px);
		}
		.outline,
		.centre,
		.side {
			min-height: 0;
		}
		.outline > :global(*) {
			max-height: 100%;
		}
		.stage-card {
			flex: 1;
			min-height: 0;
		}
		.stage-box {
			flex: 1;
			min-height: 0;
			max-width: none;
			container-type: size;
			display: grid;
			place-items: center;
			background: radial-gradient(circle, var(--line-soft) 1px, transparent 1.2px) 0 0 / 22px 22px;
		}
		.stage-box :global(.stage) {
			width: min(100cqw, 100cqh * 16 / 9);
		}
		.side :global(.panel) {
			flex: 1;
		}
	}
	/* Full screen: the picture grows; the head, timeline and bar stay. */
	.stage-card:fullscreen .stage-box {
		flex: 1;
		min-height: 0;
		max-width: none;
		container-type: size;
		display: grid;
		place-items: center;
	}
	.stage-card:fullscreen .stage-box :global(.stage) {
		width: min(100cqw, 100cqh * 16 / 9);
	}

	.menu-btn {
		display: none;
		align-self: flex-start;
		font-size: 13px;
	}
	.drawer {
		width: min(340px, 88vw);
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		margin-inline-end: auto;
		padding: 0;
		border: none;
		border-inline-end: 1px solid var(--edge);
		background: var(--paper);
		color: inherit;
		box-shadow: var(--pop-shadow);
	}
	.drawer::backdrop {
		background: rgb(0 0 0 / 0.4);
	}
	.drawer[open] {
		animation: slide-in 0.18s ease-out;
	}
	.drawer__inner {
		position: relative;
		height: 100%;
		overflow-y: auto;
		padding: 14px 12px 24px;
	}
	.drawer__close {
		position: absolute;
		top: 10px;
		inset-inline-end: 10px;
		padding: 4px 10px;
	}
	@keyframes slide-in {
		from {
			transform: translateX(-100%);
		}
	}
	:global([dir='rtl']) .drawer[open] {
		animation-name: slide-in-rtl;
	}
	@keyframes slide-in-rtl {
		from {
			transform: translateX(100%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.drawer[open] {
			animation: none;
		}
	}

	/* Medium screens: the course goes into the drawer; picture and panel stay side by side. */
	@media (max-width: 1280px) {
		.player {
			grid-template-columns: minmax(0, 1fr) clamp(300px, 32vw, 380px);
		}
		.outline {
			display: none;
		}
		.menu-btn {
			display: inline-flex;
		}
	}
	/* Narrow screens: one column, the explanation under the picture. */
	@media (max-width: 1080px) {
		.player {
			grid-template-columns: minmax(0, 1fr);
		}
		.stage-head {
			flex-direction: column;
		}
		.stage-head :global(.hud) {
			max-width: none;
			justify-content: flex-start;
		}
	}
	@media (max-width: 860px) {
		.player {
			/* Room for the control bar fixed along the bottom. */
			padding-bottom: 96px;
		}
		.stage-head {
			padding: 14px 14px 4px;
		}
		.lesson-head {
			padding: 14px 14px 12px;
		}
		h2 {
			font-size: 18px;
		}
		/* On phones the explanation is below the picture: keep the controls
		   in a bar along the bottom of the screen. */
		.bar-slot {
			position: fixed;
			inset-inline: 0;
			top: auto;
			bottom: 0;
			border-radius: 0;
			z-index: 5;
			padding-bottom: env(safe-area-inset-bottom);
			background: var(--sheet);
			border-top: 1px solid var(--edge);
			box-shadow: 0 -4px 14px rgb(0 0 0 / 0.12);
		}
	}
</style>
