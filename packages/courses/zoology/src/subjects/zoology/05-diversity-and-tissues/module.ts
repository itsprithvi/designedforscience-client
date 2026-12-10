import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import basisOfClassification from './01-basis-of-classification';
import poriferaToFlatworms from './02-porifera-to-flatworms';
import wormsAndArthropods from './03-worms-and-arthropods';
import molluscsToHemichordates from './04-molluscs-to-hemichordates';
import chordates from './05-chordates';
import epithelialAndConnectiveTissue from './06-epithelial-and-connective-tissue';
import muscleAndNervousTissue from './07-muscle-and-nervous-tissue';
import cockroachAndFrog from './08-cockroach-and-frog';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	basisOfClassification,
	poriferaToFlatworms,
	wormsAndArthropods,
	molluscsToHemichordates,
	chordates,
	epithelialAndConnectiveTissue,
	muscleAndNervousTissue,
	cockroachAndFrog
];

/** Course map: curriculum/zoology/README.md, module 05. */
const diversityAndTissues: ModuleInput = {
	id: 'diversity-and-tissues',
	num: '05',
	title: 'Animal Diversity & Tissues',
	color: 'teal',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'basis-of-classification',
		'porifera-to-flatworms',
		'worms-and-arthropods',
		'molluscs-to-hemichordates',
		'chordates',
		'epithelial-and-connective-tissue',
		'muscle-and-nervous-tissue',
		'cockroach-and-frog'
	])
};

export default diversityAndTissues;
