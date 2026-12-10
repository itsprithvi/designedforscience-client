import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import framesOfReference from './01-frames-of-reference';
import speedOfLight from './02-speed-of-light';
import timeDilation from './03-time-dilation';
import lengthContraction from './04-length-contraction';
import relativisticEnergy from './05-relativistic-energy';
import generalRelativity from './06-general-relativity';
import stars from './07-stars';
import expandingUniverse from './08-expanding-universe';
import bigBang from './09-big-bang';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	framesOfReference,
	speedOfLight,
	timeDilation,
	lengthContraction,
	relativisticEnergy,
	generalRelativity,
	stars,
	expandingUniverse,
	bigBang
];

/** Storyboards: curriculum/18-relativity-and-cosmos/ */
const relativityAndCosmos: ModuleInput = {
	id: 'relativity-and-cosmos',
	num: '18',
	title: 'Relativity & the Universe',
	color: 'blue',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'frames-of-reference',
		'speed-of-light',
		'time-dilation',
		'length-contraction',
		'relativistic-energy',
		'general-relativity',
		'stars',
		'expanding-universe',
		'big-bang'
	])
};

export default relativityAndCosmos;
