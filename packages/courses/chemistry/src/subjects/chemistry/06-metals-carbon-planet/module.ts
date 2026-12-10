import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import reactivitySeries from './01-reactivity-series';
import extractingMetals from './02-extracting-metals';
import rustingAndCorrosion from './03-rusting-and-corrosion';
import alloys from './04-alloys';
import carbonCompounds from './05-carbon-compounds';
import hydrocarbons from './06-hydrocarbons';
import crudeOilAndFuels from './07-crude-oil-and-fuels';
import combustion from './08-combustion';
import airAndTheAtmosphere from './09-air-and-the-atmosphere';
import waterTreatment from './10-water-treatment';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	reactivitySeries,
	extractingMetals,
	rustingAndCorrosion,
	alloys,
	carbonCompounds,
	hydrocarbons,
	crudeOilAndFuels,
	combustion,
	airAndTheAtmosphere,
	waterTreatment
];

/** Storyboards: curriculum/06-metals-carbon-planet/ */
const metalsCarbonPlanet: ModuleInput = {
	id: 'metals-carbon-planet',
	num: '06',
	title: 'Metals, Carbon & the Planet',
	color: 'pink',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'reactivity-series',
		'extracting-metals',
		'rusting-and-corrosion',
		'alloys',
		'carbon-compounds',
		'hydrocarbons',
		'crude-oil-and-fuels',
		'combustion',
		'air-and-the-atmosphere',
		'water-treatment'
	])
};

export default metalsCarbonPlanet;
