/*
 * The current step lives in the address (?step=3), not in the page path, so
 * each lesson is one pre-built page. The query can't be read while
 * pre-rendering, so the page renders step 1 at build time and on first
 * hydration, then moves to the address's step once mounted (app.html hides
 * the page until then, so step 1 doesn't flash).
 */
import { onMount } from 'svelte';
import { page } from '$app/state';

/** Call during component setup; returns the current step, 1…total. */
export function useStep(total: () => number) {
	let mounted = $state(false);
	onMount(() => (mounted = true));
	const step = $derived.by(() => {
		if (!mounted) return 1;
		const n = Number(page.url.searchParams.get('step') ?? 1);
		return Number.isInteger(n) && n >= 1 && n <= total() ? n : 1;
	});
	return {
		get current() {
			return step;
		}
	};
}
