<script lang="ts">
	import { locales, type Locale } from '#lib/i18n/runtime.ts';
	import { m } from '#lib/i18n/messages.ts';
	import { localeNames } from '#lib/i18n/locales.ts';
	import { lang, useLocale } from '#lib/i18n/locale.svelte.ts';

	// Switches in place: same page, same step, new words.
	function change(e: Event & { currentTarget: HTMLSelectElement }) {
		void useLocale(e.currentTarget.value as Locale);
	}
</script>

<label>
	<span class="sr-only">{m.language()}</span>
	<select class="control" value={lang.current} onchange={change}>
		{#each locales as locale (locale)}
			<option value={locale}>{localeNames[locale] ?? locale}</option>
		{/each}
	</select>
</label>
