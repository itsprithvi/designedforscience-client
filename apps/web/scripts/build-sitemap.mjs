#!/usr/bin/env node
/*
 * Writes build/sitemap.xml (every public page: the home page, each course's
 * lessons and case studies, and the shared pages) and build/robots.txt
 * (which points search engines at it). Run after `vite build`. The address
 * comes from ORIGIN in src/lib/site.ts.
 */
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { ORIGIN } from '../src/lib/site.ts';

const build = join(import.meta.dirname, '..', 'build');

function pages(dir) {
	return readdirSync(dir).flatMap((name) => {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) return name === '_app' || name === 'dev' ? [] : pages(p);
		return name.endsWith('.html') ? [p] : [];
	});
}

const urls = pages(build)
	.map((file) => relative(build, file).split(sep).join('/'))
	// Not the 404 page, not old addresses that only forward (membership → support), and not quiz
	// pages (they ask search engines not to index them).
	.filter(
		(path) =>
			path !== '404.html' &&
			path !== 'membership.html' &&
			!/(^|\/)quiz(\.html|\/index\.html)$/.test(path)
	)
	.map((path) => '/' + path.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, ''))
	.sort();

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
writeFileSync(
	join(build, 'sitemap.xml'),
	'<?xml version="1.0" encoding="UTF-8"?>\n' +
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
		urls.map((u) => `  <url><loc>${escape(ORIGIN + u)}</loc></url>`).join('\n') +
		'\n</urlset>\n'
);
writeFileSync(
	join(build, 'robots.txt'),
	`User-agent: *\nDisallow: /api/\nDisallow: /*/dev/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`
);
console.log(`sitemap: ${urls.length} pages for ${ORIGIN}`);
