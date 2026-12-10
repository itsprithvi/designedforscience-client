import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import positionAndDistance from './01-position-and-distance';
import speed from './02-speed';
import velocity from './03-velocity';
import distanceTimeGraphs from './04-distance-time-graphs';
import acceleration from './05-acceleration';
import velocityTimeGraphs from './06-velocity-time-graphs';
import equationsOfMotion from './07-equations-of-motion';
import freeFall from './08-free-fall';
import relativeVelocity from './09-relative-velocity';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	positionAndDistance,
	speed,
	velocity,
	distanceTimeGraphs,
	acceleration,
	velocityTimeGraphs,
	equationsOfMotion,
	freeFall,
	relativeVelocity
];

/** Storyboards: curriculum/01-motion/ */
const motion: ModuleInput = {
	id: 'motion',
	num: '01',
	title: 'Motion',
	color: 'green',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'position-and-distance',
		'speed',
		'velocity',
		'distance-time-graphs',
		'acceleration',
		'velocity-time-graphs',
		'equations-of-motion',
		'free-fall',
		'relative-velocity'
	])
};

export default motion;
