/*
 * The ONE place progress is stored, one store per course (lesson ids are
 * only unique within a course). Always kept in this browser (localStorage),
 * so learning works signed out and offline. When signed in,
 * lib/account/session.svelte.ts syncs each course with the server: it
 * merges on sign-in (`merge`) and uploads changed lessons (`onChange`).
 *
 * `progress` is the current course's store (from the address);
 * `progressOf(site)` is any course's.
 */
import { browser } from '$app/env';
import { mergeMaps, type ProgressMap, type ProgressRow } from '@dfs/account';
import { currentSite } from '#lib/courses.ts';
import { SITES, type SiteId } from '#lib/site.ts';

// Keys from the separate sites (math's was dfm:progress:v1) are kept, so
// nothing saved before the move is lost.
const keyOf = (site: SiteId) => (site === 'math' ? 'dfm:progress:v1' : `dfm:progress:${site}:v1`);

export type LessonProgress = ProgressRow;

interface Stored {
	v: 1;
	lessons: ProgressMap;
}

const empty = (): Stored => ({ v: 1, lessons: {} });

function isStored(x: unknown): x is Stored {
	return (
		typeof x === 'object' &&
		x !== null &&
		(x as { v?: unknown }).v === 1 &&
		typeof (x as { lessons?: unknown }).lessons === 'object'
	);
}

/** Rows saved before sync existed have no `updatedAt`: treat them as old. */
function normalize(data: Stored): Stored {
	for (const row of Object.values(data.lessons))
		row.updatedAt ??= row.completedAt ?? '1970-01-01T00:00:00.000Z';
	return data;
}

function read(key: string): Stored {
	try {
		const raw: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
		return isStored(raw) ? normalize(raw) : empty();
	} catch {
		return empty();
	}
}

function write(key: string, data: Stored) {
	try {
		localStorage.setItem(key, JSON.stringify(data));
	} catch {
		/* storage blocked (private mode etc.): progress just won't persist */
	}
}

type Listener = (lessonId: string, row: ProgressRow) => void;

class Progress {
	data = $state<Stored>(empty());
	#listeners = new Set<Listener>();
	#key: string;

	constructor(readonly site: SiteId) {
		this.#key = keyOf(site);
		if (browser) this.data = read(this.#key);
	}

	get(lessonId: string): LessonProgress | undefined {
		return this.data.lessons[lessonId];
	}

	/** Record that `step` (1-based) of a lesson with `total` steps was viewed. */
	visit(lessonId: string, version: number, step: number, total: number) {
		const prev = this.data.lessons[lessonId];
		const now = new Date().toISOString();
		const p: LessonProgress =
			prev && prev.version === version
				? { ...prev, seen: [...prev.seen] }
				: { version, seen: [], last: 1, completedAt: null, updatedAt: now };
		if (p.seen.includes(step) && p.last === step) return;
		if (!p.seen.includes(step)) p.seen.push(step);
		p.last = step;
		if (!p.completedAt && step === total) p.completedAt = now;
		p.updatedAt = now;
		this.data.lessons[lessonId] = p;
		write(this.#key, $state.snapshot(this.data));
		for (const l of this.#listeners) l(lessonId, $state.snapshot(p));
	}

	isDone(lessonId: string) {
		return Boolean(this.data.lessons[lessonId]?.completedAt);
	}

	/** Everything, as plain data (for syncing). */
	all(): ProgressMap {
		return $state.snapshot(this.data.lessons);
	}

	/** Merge in rows from elsewhere (the server) and save; returns the merged map. */
	merge(other: ProgressMap): ProgressMap {
		const merged = mergeMaps(this.all(), other);
		this.data.lessons = merged;
		write(this.#key, $state.snapshot(this.data));
		return merged;
	}

	/** Be told whenever a lesson's progress changes here. Returns an unsubscribe function. */
	onChange(listener: Listener) {
		this.#listeners.add(listener);
		return () => this.#listeners.delete(listener);
	}
}

const stores = Object.fromEntries(SITES.map((s) => [s, new Progress(s)])) as Record<
	SiteId,
	Progress
>;

/** One course's progress. */
export const progressOf = (site: SiteId) => stores[site];

/** The current course's progress (course pages only). */
export const progress = {
	get: (lessonId: string) => here().get(lessonId),
	isDone: (lessonId: string) => here().isDone(lessonId),
	visit: (...args: Parameters<Progress['visit']>) => here().visit(...args)
};

function here() {
	const site = currentSite();
	if (!site) throw new Error('progress used outside a course page');
	return stores[site];
}
