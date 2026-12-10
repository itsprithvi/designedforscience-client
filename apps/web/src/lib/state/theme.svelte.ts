/*
 * Appearance settings: light / dark / follow the device, the colour theme
 * (each subject's own colours, or one theme everywhere) and reduced motion.
 * app.html applies the saved choices before first paint (no flash); this
 * class reads them back, changes them and remembers them.
 */
const THEME_KEY = 'dfm:theme';
const PALETTE_KEY = 'dfm:palette';
const MOTION_KEY = 'dfm:motion';

export const MODES = ['system', 'light', 'dark'] as const;
export type Mode = (typeof MODES)[number];

/** Colour themes (tokens.css, [data-palette]); "subject" means each subject's own colours. */
export const PALETTES = [
	'subject',
	'slate',
	'sand',
	'mint',
	'iris',
	'leaf',
	'coral',
	'ocean',
	'rose',
	'plum',
	'sky',
	'sunflower',
	'graphite',
	'contrast'
] as const;
export type Palette = (typeof PALETTES)[number];

const store = {
	get(key: string): string | null {
		try {
			return localStorage.getItem(key);
		} catch {
			return null;
		}
	},
	set(key: string, value: string | null) {
		try {
			if (value === null) localStorage.removeItem(key);
			else localStorage.setItem(key, value);
		} catch {
			// storage blocked: the choice just won't be remembered
		}
	}
};

class Theme {
	mode = $state<Mode>('system');
	dark = $state(false);
	palette = $state<Palette>('subject');
	reduceMotion = $state(false);
	#query: MediaQueryList | undefined;

	/** Call once on mount to read what app.html applied. */
	init() {
		if (this.#query) return;
		const saved = store.get(THEME_KEY);
		this.mode = saved === 'light' || saved === 'dark' ? saved : 'system';
		this.dark = document.documentElement.dataset.theme === 'dark';
		const palette = store.get(PALETTE_KEY);
		this.palette = (PALETTES as readonly string[]).includes(palette ?? '')
			? (palette as Palette)
			: 'subject';
		this.reduceMotion = store.get(MOTION_KEY) === 'reduce';
		this.#query = matchMedia('(prefers-color-scheme: dark)');
		this.#query.addEventListener('change', () => {
			if (this.mode === 'system') this.#apply();
		});
	}

	#apply() {
		this.dark = this.mode === 'system' ? Boolean(this.#query?.matches) : this.mode === 'dark';
		document.documentElement.dataset.theme = this.dark ? 'dark' : 'light';
	}

	setMode(mode: Mode) {
		this.mode = mode;
		store.set(THEME_KEY, mode === 'system' ? null : mode);
		this.#apply();
	}

	/** The top bar's quick switch: flips light and dark (and stops following the device). */
	toggle() {
		this.setMode(this.dark ? 'light' : 'dark');
	}

	setPalette(palette: Palette) {
		this.palette = palette;
		const root = document.documentElement;
		if (palette === 'subject') delete root.dataset.palette;
		else root.dataset.palette = palette;
		store.set(PALETTE_KEY, palette === 'subject' ? null : palette);
	}

	setReduceMotion(on: boolean) {
		this.reduceMotion = on;
		const root = document.documentElement;
		if (on) root.dataset.motion = 'reduce';
		else delete root.dataset.motion;
		store.set(MOTION_KEY, on ? 'reduce' : null);
	}
}

export const theme = new Theme();

/** Reduced motion: the learner's setting, or the device's. Read when a picture is set up. */
export function prefersReducedMotion(): boolean {
	if (typeof document === 'undefined') return false;
	if (document.documentElement.dataset.motion === 'reduce') return true;
	return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
