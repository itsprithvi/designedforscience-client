import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import electricCharge from './01-electric-charge';
import current from './02-current';
import voltage from './03-voltage';
import resistanceAndOhmsLaw from './04-resistance-and-ohms-law';
import seriesAndParallel from './05-series-and-parallel';
import electricalPower from './06-electrical-power';
import magnetsAndFields from './07-magnets-and-fields';
import electromagnets from './08-electromagnets';
import motorEffect from './09-motor-effect';
import generators from './10-generators';
import transformersAndMains from './11-transformers-and-mains';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	electricCharge,
	current,
	voltage,
	resistanceAndOhmsLaw,
	seriesAndParallel,
	electricalPower,
	magnetsAndFields,
	electromagnets,
	motorEffect,
	generators,
	transformersAndMains
];

/** Storyboards: curriculum/06-electricity-and-magnetism/ */
const electricityAndMagnetism: ModuleInput = {
	id: 'electricity-and-magnetism',
	num: '06',
	title: 'Electricity & Magnetism',
	color: 'pink',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'electric-charge',
		'current',
		'voltage',
		'resistance-and-ohms-law',
		'series-and-parallel',
		'electrical-power',
		'magnets-and-fields',
		'electromagnets',
		'motor-effect',
		'generators',
		'transformers-and-mains'
	])
};

export default electricityAndMagnetism;
