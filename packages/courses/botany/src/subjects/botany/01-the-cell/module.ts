import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import seeingCells from './01-seeing-cells';
import cellTheory from './02-cell-theory';
import plantAndAnimalCells from './03-plant-and-animal-cells';
import organelles from './04-organelles';
import prokaryotesAndEukaryotes from './05-prokaryotes-and-eukaryotes';
import diffusionAndOsmosis from './06-diffusion-and-osmosis';
import whyCellsAreSmall from './07-why-cells-are-small';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	seeingCells,
	cellTheory,
	plantAndAnimalCells,
	organelles,
	prokaryotesAndEukaryotes,
	diffusionAndOsmosis,
	whyCellsAreSmall
];

/** Course map: curriculum/botany/README.md, module 01. */
const theCell: ModuleInput = {
	id: 'the-cell',
	num: '01',
	title: 'The Cell',
	color: 'green',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'seeing-cells',
		'cell-theory',
		'plant-and-animal-cells',
		'organelles',
		'prokaryotes-and-eukaryotes',
		'diffusion-and-osmosis',
		'why-cells-are-small'
	])
};

export default theCell;
