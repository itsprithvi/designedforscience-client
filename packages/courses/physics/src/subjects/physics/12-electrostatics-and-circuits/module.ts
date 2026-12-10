import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import coulombsLaw from './01-coulombs-law';
import electricField from './02-electric-field';
import gaussLaw from './03-gauss-law';
import electricPotential from './04-electric-potential';
import capacitors from './05-capacitors';
import dielectricsAndEnergy from './06-dielectrics-and-energy';
import resistivityAndDrift from './07-resistivity-and-drift';
import emfAndInternalResistance from './08-emf-and-internal-resistance';
import kirchhoffsLaws from './09-kirchhoffs-laws';
import wheatstoneAndPotentiometer from './10-wheatstone-and-potentiometer';
import rcCircuits from './11-rc-circuits';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	coulombsLaw,
	electricField,
	gaussLaw,
	electricPotential,
	capacitors,
	dielectricsAndEnergy,
	resistivityAndDrift,
	emfAndInternalResistance,
	kirchhoffsLaws,
	wheatstoneAndPotentiometer,
	rcCircuits
];

/** Storyboards: curriculum/12-electrostatics-and-circuits/ */
const electrostaticsAndCircuits: ModuleInput = {
	id: 'electrostatics-and-circuits',
	num: '12',
	title: 'Electric Fields & Circuits',
	color: 'teal',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'coulombs-law',
		'electric-field',
		'gauss-law',
		'electric-potential',
		'capacitors',
		'dielectrics-and-energy',
		'resistivity-and-drift',
		'emf-and-internal-resistance',
		'kirchhoffs-laws',
		'wheatstone-and-potentiometer',
		'rc-circuits'
	])
};

export default electrostaticsAndCircuits;
