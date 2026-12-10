import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import hookesLaw from './01-hookes-law';
import elasticity from './02-elasticity';
import fluidPressure from './03-fluid-pressure';
import buoyancy from './04-buoyancy';
import pascalsLaw from './05-pascals-law';
import fluidFlow from './06-fluid-flow';
import viscosity from './07-viscosity';
import surfaceTension from './08-surface-tension';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	hookesLaw,
	elasticity,
	fluidPressure,
	buoyancy,
	pascalsLaw,
	fluidFlow,
	viscosity,
	surfaceTension
];

/** Storyboards: curriculum/09-properties-of-matter/ */
const propertiesOfMatter: ModuleInput = {
	id: 'properties-of-matter',
	num: '09',
	title: 'Properties of Matter',
	color: 'violet',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'hookes-law',
		'elasticity',
		'fluid-pressure',
		'buoyancy',
		'pascals-law',
		'fluid-flow',
		'viscosity',
		'surface-tension'
	])
};

export default propertiesOfMatter;
