import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import lewisStructures from './01-lewis-structures';
import dativeAndMultipleBonds from './02-dative-and-multiple-bonds';
import resonance from './03-resonance';
import vseprShapes from './04-vsepr-shapes';
import bondPolarity from './05-bond-polarity';
import hybridisation from './06-hybridisation';
import sigmaAndPi from './07-sigma-and-pi';
import intermolecularForces from './08-intermolecular-forces';
import hydrogenBonding from './09-hydrogen-bonding';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	lewisStructures,
	dativeAndMultipleBonds,
	resonance,
	vseprShapes,
	bondPolarity,
	hybridisation,
	sigmaAndPi,
	intermolecularForces,
	hydrogenBonding
];

/** Storyboards: curriculum/09-bonding-and-shapes/ */
const bondingAndShapes: ModuleInput = {
	id: 'bonding-and-shapes',
	num: '09',
	title: 'Bonding & Molecular Shape',
	color: 'violet',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'lewis-structures',
		'dative-and-multiple-bonds',
		'resonance',
		'vsepr-shapes',
		'bond-polarity',
		'hybridisation',
		'sigma-and-pi',
		'intermolecular-forces',
		'hydrogen-bonding'
	])
};

export default bondingAndShapes;
