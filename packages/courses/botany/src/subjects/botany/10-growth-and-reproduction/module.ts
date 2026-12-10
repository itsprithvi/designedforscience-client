import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import auxinAndTropisms from './01-auxin-and-tropisms';
import gibberellinsAndCytokinins from './02-gibberellins-and-cytokinins';
import ethyleneAndAba from './03-ethylene-and-aba';
import photoperiodism from './04-photoperiodism';
import alternationOfGenerations from './05-alternation-of-generations';
import doubleFertilisation from './06-double-fertilisation';
import outbreedingAndApomixis from './07-outbreeding-and-apomixis';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	auxinAndTropisms,
	gibberellinsAndCytokinins,
	ethyleneAndAba,
	photoperiodism,
	alternationOfGenerations,
	doubleFertilisation,
	outbreedingAndApomixis
];

/** Course map: curriculum/botany/README.md, module 10. */
const growthAndReproduction: ModuleInput = {
	id: 'growth-and-reproduction',
	num: '10',
	title: 'Growth, Hormones & Plant Reproduction',
	color: 'orange',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'auxin-and-tropisms',
		'gibberellins-and-cytokinins',
		'ethylene-and-aba',
		'photoperiodism',
		'alternation-of-generations',
		'double-fertilisation',
		'outbreeding-and-apomixis'
	])
};

export default growthAndReproduction;
