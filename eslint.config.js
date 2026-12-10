/*
 * One ESLint config for the whole monorepo: apps/web and every package.
 * Type-aware rules use each folder's own tsconfig via the project service.
 */
import prettier from 'eslint-config-prettier';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
	globalIgnores([
		'**/node_modules/',
		'**/build/',
		'**/build-private/',
		'**/.svelte-kit/',
		'**/test-results/',
		// Generated per course (pnpm --filter @dfs/course-<site> generate).
		'packages/courses/*/src/i18n/',
		'packages/courses/*/src/manifest.ts'
	]),
	js.configs.recommended,
	ts.configs.recommendedTypeChecked,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: {
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname
			},
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			// TypeScript already checks undefined names; see typescript-eslint FAQ.
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		// Root config files and Node scripts belong to no tsconfig: lint them without type info.
		files: ['*.js', 'scripts/**/*.{js,mjs}', 'apps/*/scripts/**/*.{js,mjs}'],
		extends: [ts.configs.disableTypeChecked]
	}
);
