/** Cloudflare Worker entry point — pure static asset serving. */
export default {
	async fetch(request, env) {
		return env.ASSETS.fetch(request);
	},
};
