/*
 * Who is signed in and what the server supports. Wraps @dfs/account's
 * client in reactive state, and keeps every course's progress in sync while
 * signed in: merge on sign-in, then upload changed lessons in small
 * batches. One sign-in (the backend's "science" site) covers every course;
 * progress is kept per course. Without a backend (e.g. local dev with no API
 * running), `available` stays false: sign-in is hidden and nothing is gated.
 */
import {
	ApiError,
	changedFrom,
	createClient,
	type Health,
	type Me,
	type ProgressMap,
	type ReportInput
} from '@dfs/account';
import { progressOf } from '#lib/state/progress.svelte.ts';
import { MEMBERSHIP, SITES, type SiteId } from '#lib/site.ts';

/** Sign-in and the account: the backend's "science" site. */
const client = createClient(MEMBERSHIP);
/** Each course's progress (and contact-form reports about its pages). */
const courseClients = Object.fromEntries(SITES.map((s) => [s, createClient(s)])) as Record<
	SiteId,
	ReturnType<typeof createClient>
>;
const UPLOAD_DELAY = 2000;

class Session {
	/** False until we know whether a backend answers. */
	ready = $state(false);
	/** A backend answered /api/health. */
	available = $state(false);
	features = $state<Health['features']>({ email: false, google: false });
	me = $state<Me | null>(null);

	readonly user = $derived(this.me?.user ?? null);

	#pending: Record<SiteId, ProgressMap> = {
		math: {},
		physics: {},
		chemistry: {},
		botany: {},
		zoology: {}
	};
	#timer: ReturnType<typeof setTimeout> | undefined;
	#stopSync: (() => void) | undefined;
	#started = false;

	/** Call once in the browser. */
	async start() {
		if (this.#started) return;
		this.#started = true;
		try {
			const health = await client.health();
			this.available = health.ok;
			this.features = health.features;
			if (this.available) await this.#setMe(await client.me());
		} catch {
			this.available = false;
		} finally {
			this.ready = true;
		}
	}

	async #setMe(me: Me | null) {
		this.me = me;
		this.#stopSync?.();
		this.#stopSync = undefined;
		if (me) await this.#startSync();
	}

	/** Merge this browser's progress with the account's, then upload changes as they happen. */
	async #startSync() {
		// Listen first, so a step viewed while the merge below is running is
		// still uploaded. The server merges every upload, so order doesn't matter.
		const stops = SITES.map((site) =>
			progressOf(site).onChange((id, row) => {
				this.#pending[site][id] = row;
				clearTimeout(this.#timer);
				this.#timer = setTimeout(() => void this.#flush(), UPLOAD_DELAY);
			})
		);
		this.#stopSync = () => stops.forEach((stop) => stop());
		await Promise.all(
			SITES.map(async (site) => {
				try {
					const remote = await courseClients[site].getProgress();
					const merged = progressOf(site).merge(remote);
					const missing = changedFrom(merged, remote);
					if (Object.keys(missing).length) await courseClients[site].putProgress(missing);
				} catch {
					// Offline or server trouble: keep learning locally; the next change retries.
				}
			})
		);
	}

	async #flush() {
		if (!this.me) return;
		await Promise.all(
			SITES.map(async (site) => {
				const batch = this.#pending[site];
				this.#pending[site] = {};
				if (!Object.keys(batch).length) return;
				try {
					await courseClients[site].putProgress(batch);
				} catch {
					// Put them back; they go with the next batch.
					this.#pending[site] = { ...batch, ...this.#pending[site] };
				}
			})
		);
	}

	// ── Sign-in ──────────────────────────────────────────────────────────────

	sendCode(email: string) {
		return client.sendCode(email.trim());
	}

	/** Returns false for a wrong or expired code. */
	async verifyCode(email: string, code: string): Promise<boolean> {
		try {
			await this.#setMe(await client.verifyCode(email.trim(), code.trim()));
			return true;
		} catch (e) {
			if (e instanceof ApiError && e.code === 'invalid_code') return false;
			throw e;
		}
	}

	/** Leaves the site for Google, which sends the learner back to this page. */
	signInWithGoogle() {
		location.href = client.googleUrl(location.pathname + location.search);
	}

	async signOut() {
		await this.#flush();
		await client.logout().catch(() => {});
		await this.#setMe(null);
	}

	exportData() {
		return client.exportData();
	}

	async deleteAccount() {
		await client.deleteAccount();
		await this.#setMe(null);
	}

	/** Send a contact-form report (works signed in or out); `site` is what it is about. */
	report(site: SiteId | typeof MEMBERSHIP, input: ReportInput) {
		return (site === MEMBERSHIP ? client : courseClients[site]).report(input);
	}
}

export const session = new Session();
