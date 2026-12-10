import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import simpleHarmonicMotion from './01-simple-harmonic-motion';
import pendulumsAndSprings from './02-pendulums-and-springs';
import energyInShm from './03-energy-in-shm';
import dampingAndResonance from './04-damping-and-resonance';
import travellingWaves from './05-travelling-waves';
import superposition from './06-superposition';
import standingWaves from './07-standing-waves';
import beats from './08-beats';
import dopplerEffect from './09-doppler-effect';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	simpleHarmonicMotion,
	pendulumsAndSprings,
	energyInShm,
	dampingAndResonance,
	travellingWaves,
	superposition,
	standingWaves,
	beats,
	dopplerEffect
];

/** Storyboards: curriculum/11-oscillations-and-waves/ */
const oscillationsAndWaves: ModuleInput = {
	id: 'oscillations-and-waves',
	num: '11',
	title: 'Oscillations & Waves',
	color: 'blue',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'simple-harmonic-motion',
		'pendulums-and-springs',
		'energy-in-shm',
		'damping-and-resonance',
		'travelling-waves',
		'superposition',
		'standing-waves',
		'beats',
		'doppler-effect'
	])
};

export default oscillationsAndWaves;
