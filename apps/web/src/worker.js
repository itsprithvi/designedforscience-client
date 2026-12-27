/**
 * Cloudflare Worker entry point.
 * Proxies /api/* to the Go backend; everything else is served as a static asset.
 */

const API_ORIGIN = 'https://api.designedforscience.com';

export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		if (url.pathname.startsWith('/api/')) {
			const target = new URL(url.pathname + url.search, API_ORIGIN);
			const headers = new Headers(request.headers);
			headers.set('X-Forwarded-Host', url.hostname);
			headers.set('X-Forwarded-Proto', url.protocol.replace(':', ''));
			const proxied = new Request(target, {
				method: request.method,
				headers,
				body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined,
				redirect: 'follow',
			});
			return fetch(proxied);
		}

		return env.ASSETS.fetch(request);
	},
};
