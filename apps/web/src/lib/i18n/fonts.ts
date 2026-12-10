/*
 * The interface is set in Plus Jakarta Sans; lesson pictures stay in
 * JetBrains Mono (their labels are laid out for its widths). Neither has
 * Indic, CJK or Arabic glyphs, so each locale also loads one matching Noto
 * font as a fallback. Only the current locale's font is requested.
 */
const scriptFonts: Record<string, string> = {
	hi: 'Noto Sans Devanagari',
	mr: 'Noto Sans Devanagari',
	ta: 'Noto Sans Tamil',
	te: 'Noto Sans Telugu',
	kn: 'Noto Sans Kannada',
	ml: 'Noto Sans Malayalam',
	bn: 'Noto Sans Bengali',
	gu: 'Noto Sans Gujarati',
	pa: 'Noto Sans Gurmukhi',
	or: 'Noto Sans Oriya',
	ar: 'Noto Sans Arabic',
	ur: 'Noto Nastaliq Urdu',
	zh: 'Noto Sans SC',
	ja: 'Noto Sans JP',
	ko: 'Noto Sans KR'
};

export function fontsFor(locale: string) {
	const script = scriptFonts[locale];
	const families = [
		'Plus+Jakarta+Sans:wght@400;500;600;700;800',
		'JetBrains+Mono:wght@400;600;700',
		script && `${script.replaceAll(' ', '+')}:wght@400;600;700`
	]
		.filter(Boolean)
		.map((f) => `family=${f}`)
		.join('&');
	return {
		href: `https://fonts.googleapis.com/css2?${families}&display=swap`,
		/** The interface's font stack for the locale: Latin sans first, then the script font. */
		stack: [`'Plus Jakarta Sans'`, script && `'${script}'`, 'system-ui', 'sans-serif']
			.filter(Boolean)
			.join(', '),
		/** The lesson pictures' stack: Latin mono first, then the script font. */
		mono: [
			`'JetBrains Mono'`,
			script && `'${script}'`,
			'ui-monospace',
			'SFMono-Regular',
			'Menlo',
			'monospace'
		]
			.filter(Boolean)
			.join(', ')
	};
}
