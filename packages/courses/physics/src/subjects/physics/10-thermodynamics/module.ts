import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import thermalEquilibrium from './01-thermal-equilibrium';
import idealGasEquation from './02-ideal-gas-equation';
import kineticTheory from './03-kinetic-theory';
import firstLaw from './04-first-law';
import thermodynamicProcesses from './05-thermodynamic-processes';
import heatEngines from './06-heat-engines';
import secondLaw from './07-second-law';
import entropy from './08-entropy';
import thermalRadiation from './09-thermal-radiation';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	thermalEquilibrium,
	idealGasEquation,
	kineticTheory,
	firstLaw,
	thermodynamicProcesses,
	heatEngines,
	secondLaw,
	entropy,
	thermalRadiation
];

/** Storyboards: curriculum/10-thermodynamics/ */
const thermodynamics: ModuleInput = {
	id: 'thermodynamics',
	num: '10',
	title: 'Thermodynamics',
	color: 'orange',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'thermal-equilibrium',
		'ideal-gas-equation',
		'kinetic-theory',
		'first-law',
		'thermodynamic-processes',
		'heat-engines',
		'second-law',
		'entropy',
		'thermal-radiation'
	])
};

export default thermodynamics;
