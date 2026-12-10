import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import tissueCulture from './01-tissue-culture';
import recombinantDna from './02-recombinant-dna';
import pcrAndGels from './03-pcr-and-gels';
import gmCrops from './04-gm-crops';
import biosafetyAndBiopiracy from './06-biosafety-and-biopiracy';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	tissueCulture,
	recombinantDna,
	pcrAndGels,
	gmCrops,
	biosafetyAndBiopiracy
];

/** Course map: curriculum/botany/README.md, module 12. */
const plantBiotechnology: ModuleInput = {
	id: 'plant-biotechnology',
	num: '12',
	title: 'Plant Biotechnology',
	color: 'teal',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'tissue-culture',
		'recombinant-dna',
		'pcr-and-gels',
		'gm-crops',
		'genome-editing',
		'biosafety-and-biopiracy'
	])
};

export default plantBiotechnology;
