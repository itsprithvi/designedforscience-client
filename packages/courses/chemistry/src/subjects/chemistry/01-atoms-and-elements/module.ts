import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import elementsAndSymbols from './01-elements-and-symbols';
import atoms from './02-atoms';
import compoundsAndMolecules from './03-compounds-and-molecules';
import historyOfTheAtom from './04-history-of-the-atom';
import protonsNeutronsElectrons from './05-protons-neutrons-electrons';
import atomicAndMassNumber from './06-atomic-and-mass-number';
import isotopes from './07-isotopes';
import relativeAtomicMass from './08-relative-atomic-mass';
import electronShells from './09-electron-shells';
import ions from './10-ions';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	elementsAndSymbols,
	atoms,
	compoundsAndMolecules,
	historyOfTheAtom,
	protonsNeutronsElectrons,
	atomicAndMassNumber,
	isotopes,
	relativeAtomicMass,
	electronShells,
	ions
];

/** Storyboards: curriculum/01-atoms-and-elements/ */
const atomsAndElements: ModuleInput = {
	id: 'atoms-and-elements',
	num: '01',
	title: 'Atoms & Elements',
	color: 'green',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'elements-and-symbols',
		'atoms',
		'compounds-and-molecules',
		'history-of-the-atom',
		'protons-neutrons-electrons',
		'atomic-and-mass-number',
		'isotopes',
		'relative-atomic-mass',
		'electron-shells',
		'ions'
	])
};

export default atomsAndElements;
