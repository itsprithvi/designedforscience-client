/*
 * Typed calls to the shared backend. Framework-free: each site wraps this in
 * its own state (this site: apps/web/src/lib/account/session.svelte.ts).
 */
import {
	ApiError,
	type ApiErrorCode,
	type Health,
	type Me,
	type ProgressMap,
	type ReportInput,
	type Site
} from './api';

export interface ClientOptions {
	/** Where the API lives; '/api' on every site (same origin). */
	base?: string;
	fetch?: typeof fetch;
}

export function createClient(site: Site, options: ClientOptions = {}) {
	const base = options.base ?? '/api';
	const f = options.fetch ?? ((...a: Parameters<typeof fetch>) => fetch(...a));

	async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
		const res = await f(`${base}${path}`, {
			method,
			credentials: 'same-origin',
			headers: body === undefined ? undefined : { 'content-type': 'application/json' },
			body: body === undefined ? undefined : JSON.stringify(body)
		});
		if (res.status === 204) return undefined as T;
		const data: unknown = await res.json().catch(() => ({}));
		if (!res.ok) {
			const code = (data as { error?: ApiErrorCode }).error ?? 'server_error';
			throw new ApiError(res.status, code);
		}
		return data as T;
	}

	return {
		site,
		health: () => call<Health>('GET', '/health'),
		/** The signed-in user, or null. */
		me: () =>
			call<Me>('GET', '/auth/me').catch((e: unknown) => {
				if (e instanceof ApiError && e.status === 401) return null;
				throw e;
			}),
		sendCode: (email: string) => call<void>('POST', '/auth/email/start', { email, site }),
		verifyCode: (email: string, code: string) =>
			call<Me>('POST', '/auth/email/verify', { email, code, site }),
		/** Where to send the browser for Google sign-in; it comes back to `returnTo`. */
		googleUrl: (returnTo: string) =>
			`${base}/auth/google/start?site=${site}&return=${encodeURIComponent(returnTo)}`,
		logout: () => call<void>('POST', '/auth/logout'),
		getProgress: () =>
			call<{ lessons: ProgressMap }>('GET', `/progress?site=${site}`).then((r) => r.lessons),
		putProgress: (lessons: ProgressMap) =>
			call<{ lessons: ProgressMap }>('PUT', '/progress', { site, lessons }).then((r) => r.lessons),
		/** Send a contact-form report; the team's address stays on the server. */
		report: (input: ReportInput) => call<void>('POST', '/report', { site, ...input }),
		exportData: () => call<unknown>('GET', '/account/export'),
		deleteAccount: () => call<void>('DELETE', '/account')
	};
}

export type AccountClient = ReturnType<typeof createClient>;
