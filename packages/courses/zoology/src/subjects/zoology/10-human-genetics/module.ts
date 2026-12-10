import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import chromosomesAndKaryotype from './01-chromosomes-and-karyotype';
import sexDetermination from './02-sex-determination';
import bloodGroupGenetics from './03-blood-group-genetics';
import sexLinkedTraits from './04-sex-linked-traits';
import pedigrees from './05-pedigrees';
import geneticDisorders from './06-genetic-disorders';
import polygenicTraitsAndEnvironment from './07-polygenic-traits-and-environment';
import geneticTestingAndGenomes from './08-genetic-testing-and-genomes';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	chromosomesAndKaryotype,
	sexDetermination,
	bloodGroupGenetics,
	sexLinkedTraits,
	pedigrees,
	geneticDisorders,
	polygenicTraitsAndEnvironment,
	geneticTestingAndGenomes
];

/** Course map: curriculum/zoology/README.md, module 10. */
const humanGenetics: ModuleInput = {
	id: 'human-genetics',
	num: '10',
	title: 'Human Genetics & Health',
	color: 'orange',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'chromosomes-and-karyotype',
		'sex-determination',
		'blood-group-genetics',
		'sex-linked-traits',
		'pedigrees',
		'genetic-disorders',
		'polygenic-traits-and-environment',
		'genetic-testing-and-genomes'
	])
};

export default humanGenetics;
