/*
 * Autoplay: when on, the lesson player moves to the next step by itself
 * after the step's time, like a video. It never waits for input (question
 * steps open already answered; the questions are asked in the quizzes).
 *
 * It only starts when the learner presses ▶ Autoplay (or P), and only for
 * the lesson they are on: every lesson opens with it off. The speed (Slow,
 * Medium, Fast) is remembered on this device.
 */

export const SPEEDS = ['slow', 'medium', 'fast'] as const;
export type Speed = (typeof SPEEDS)[number];

const SPEED_KEY = 'dfm:autoplay-speed';
/** Where an earlier version remembered on/off; cleared so it no longer switches itself on. */
const OLD_KEY = 'dfm:autoplay';

class Autoplay {
	on = $state(false);
	speed = $state<Speed>('medium');
	/** The lesson autoplay belongs to (kept here, so a page rebuilt for the same lesson keeps playing). */
	#lesson = '';
	/** When the lesson page last went away (0 while it shows). */
	#leftAt = 0;

	/**
	 * Call whenever a lesson page shows. A different lesson, or coming back to
	 * one later, starts with autoplay off; the same lesson rebuilt at once
	 * (after a language change) keeps playing.
	 */
	open(lessonKey: string) {
		const same = lessonKey === this.#lesson;
		// Still showing (the effect re-ran), or rebuilt within 2 s: the same visit.
		const sameVisit = this.#leftAt === 0 || Date.now() - this.#leftAt < 2000;
		this.#leftAt = 0;
		if (same && sameVisit) return;
		this.#lesson = lessonKey;
		this.on = false;
		try {
			localStorage.removeItem(OLD_KEY);
			const saved = localStorage.getItem(SPEED_KEY);
			if (saved && (SPEEDS as readonly string[]).includes(saved)) this.speed = saved as Speed;
		} catch {
			// storage blocked: medium speed
		}
	}

	/** Call when a lesson page goes away. */
	close() {
		this.#leftAt = Date.now();
	}

	toggle() {
		this.on = !this.on;
	}

	setSpeed(speed: Speed) {
		this.speed = speed;
		try {
			localStorage.setItem(SPEED_KEY, speed);
		} catch {
			// storage blocked: the speed just won't be remembered
		}
	}
}

export const autoplay = new Autoplay();

/**
 * How long autoplay stays on a step once its picture has drawn, in ms: a fixed
 * time per speed, the same for every step (the learner's choice, 2026-12-06).
 * The labels are time multipliers: 0.5× = 1 s, 1× = 2 s, 2× = 4 s.
 */
const STEP_MS: Record<Speed, number> = { fast: 1000, medium: 2000, slow: 4000 };

export function stepMs(speed: Speed): number {
	return STEP_MS[speed];
}
