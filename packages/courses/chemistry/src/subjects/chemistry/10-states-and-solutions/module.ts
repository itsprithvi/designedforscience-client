import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import gasLaws from './01-gas-laws';
import idealGasEquation from './02-ideal-gas-equation';
import kineticTheory from './03-kinetic-theory';
import realGases from './04-real-gases';
import partialPressures from './05-partial-pressures';
import crystalLattices from './06-crystal-lattices';
import solubilityAndTemperature from './07-solubility-and-temperature';
import vapourPressure from './08-vapour-pressure';
import colligativeProperties from './09-colligative-properties';
import osmosis from './10-osmosis';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	gasLaws,
	idealGasEquation,
	kineticTheory,
	realGases,
	partialPressures,
	crystalLattices,
	solubilityAndTemperature,
	vapourPressure,
	colligativeProperties,
	osmosis
];

/** Storyboards: curriculum/10-states-and-solutions/ */
const statesAndSolutions: ModuleInput = {
	id: 'states-and-solutions',
	num: '10',
	title: 'States of Matter & Solutions',
	color: 'orange',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'gas-laws',
		'ideal-gas-equation',
		'kinetic-theory',
		'real-gases',
		'partial-pressures',
		'crystal-lattices',
		'solubility-and-temperature',
		'vapour-pressure',
		'colligative-properties',
		'osmosis'
	])
};

export default statesAndSolutions;
