import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// fallback: build/404.html, served by Caddy for unknown addresses (shows +error.svelte).
			adapter: adapter({ fallback: '404.html' }),
			// Every course page is reached from the home page's links, or listed by entries().
			prerender: { handleUnseenRoutes: 'warn' },
			// ASSETS_BASE: CDN/R2 URL for immutable JS/CSS chunks, e.g. in Cloudflare Pages
			// set ASSETS_BASE=https://pub-xxx.r2.dev so large locale files are served from R2
			// rather than Pages (which has a 25 MB compressed deploy limit).
			paths: { assets: process.env.ASSETS_BASE ?? '' }
		})
	],
	server: {
		// Designed for Science on http://localhost:5180 (the old single-subject sites
		// used 5173-5175). Add http://localhost:5180 to the backend's ALLOWED_ORIGINS.
		port: 5180,
		strictPort: true,
		// The shared backend (designedforscience-server) runs on :8080 in development.
		// Without it, /api calls fail and the site hides sign-in and buying.
		// Keep the browser's address (localhost:5180) on forwarded requests: the
		// backend builds Google's return address from it and checks it against
		// ALLOWED_ORIGINS. (The short form `'/api': url` rewrites it to :8080.)
		proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: false } }
	},
	test: {
		expect: { requireAssertions: true },
		passWithNoTests: true,
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'client',
					browser: {
						enabled: true,
						provider: playwright(),
						instances: [{ browser: 'chromium', headless: true }]
					},
					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: ['src/lib/server/**']
				}
			},

			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
