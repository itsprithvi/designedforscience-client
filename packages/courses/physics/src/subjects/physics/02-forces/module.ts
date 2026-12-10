import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatIsAForce from './01-what-is-a-force';
import balancedForces from './02-balanced-forces';
import newtonsFirstLaw from './03-newtons-first-law';
import newtonsSecondLaw from './04-newtons-second-law';
import newtonsThirdLaw from './05-newtons-third-law';
import massAndWeight from './06-mass-and-weight';
import friction from './07-friction';
import freeBodyDiagrams from './08-free-body-diagrams';
import momentum from './09-momentum';
import conservationOfMomentum from './10-conservation-of-momentum';
import pressure from './11-pressure';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatIsAForce,
	balancedForces,
	newtonsFirstLaw,
	newtonsSecondLaw,
	newtonsThirdLaw,
	massAndWeight,
	friction,
	freeBodyDiagrams,
	momentum,
	conservationOfMomentum,
	pressure
];

/** Storyboards: curriculum/02-forces/ */
const forces: ModuleInput = {
	id: 'forces',
	num: '02',
	title: "Forces & Newton's Laws",
	color: 'violet',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-is-a-force',
		'balanced-forces',
		'newtons-first-law',
		'newtons-second-law',
		'newtons-third-law',
		'mass-and-weight',
		'friction',
		'free-body-diagrams',
		'momentum',
		'conservation-of-momentum',
		'pressure'
	])
};

export default forces;
