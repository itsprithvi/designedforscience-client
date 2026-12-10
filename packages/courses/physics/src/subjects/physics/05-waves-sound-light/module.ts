import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatIsAWave from './01-what-is-a-wave';
import waveSpeed from './02-wave-speed';
import sound from './03-sound';
import pitchLoudnessEcho from './04-pitch-loudness-echo';
import reflection from './05-reflection';
import curvedMirrors from './06-curved-mirrors';
import refraction from './07-refraction';
import totalInternalReflection from './08-total-internal-reflection';
import lenses from './09-lenses';
import theEye from './10-the-eye';
import dispersionAndColour from './11-dispersion-and-colour';
import electromagneticSpectrum from './12-electromagnetic-spectrum';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatIsAWave,
	waveSpeed,
	sound,
	pitchLoudnessEcho,
	reflection,
	curvedMirrors,
	refraction,
	totalInternalReflection,
	lenses,
	theEye,
	dispersionAndColour,
	electromagneticSpectrum
];

/** Storyboards: curriculum/05-waves-sound-light/ */
const wavesSoundLight: ModuleInput = {
	id: 'waves-sound-light',
	num: '05',
	title: 'Waves, Sound & Light',
	color: 'teal',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-is-a-wave',
		'wave-speed',
		'sound',
		'pitch-loudness-echo',
		'reflection',
		'curved-mirrors',
		'refraction',
		'total-internal-reflection',
		'lenses',
		'the-eye',
		'dispersion-and-colour',
		'electromagnetic-spectrum'
	])
};

export default wavesSoundLight;
