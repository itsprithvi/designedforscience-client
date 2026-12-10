import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whyAtomsBond from './01-why-atoms-bond';
import ionicBonding from './02-ionic-bonding';
import ionicFormulas from './03-ionic-formulas';
import ionicLattices from './04-ionic-lattices';
import covalentBonding from './05-covalent-bonding';
import dotAndCross from './06-dot-and-cross';
import simpleMolecules from './07-simple-molecules';
import giantCovalent from './08-giant-covalent';
import metallicBonding from './09-metallic-bonding';
import structureAndProperties from './10-structure-and-properties';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whyAtomsBond,
	ionicBonding,
	ionicFormulas,
	ionicLattices,
	covalentBonding,
	dotAndCross,
	simpleMolecules,
	giantCovalent,
	metallicBonding,
	structureAndProperties
];

/** Storyboards: curriculum/03-bonding/ */
const bonding: ModuleInput = {
	id: 'bonding',
	num: '03',
	title: 'Chemical Bonding',
	color: 'orange',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'why-atoms-bond',
		'ionic-bonding',
		'ionic-formulas',
		'ionic-lattices',
		'covalent-bonding',
		'dot-and-cross',
		'simple-molecules',
		'giant-covalent',
		'metallic-bonding',
		'structure-and-properties'
	])
};

export default bonding;
