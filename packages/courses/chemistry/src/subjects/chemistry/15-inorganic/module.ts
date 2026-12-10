import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import sBlock from './01-s-block';
import pBlock from './02-p-block';
import nitrogenAndSulfur from './03-nitrogen-and-sulfur';
import dBlock from './04-d-block';
import coordinationCompounds from './05-coordination-compounds';
import namingComplexes from './06-naming-complexes';
import crystalFieldTheory from './07-crystal-field-theory';
import fBlock from './08-f-block';
import metallurgy from './09-metallurgy';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	sBlock,
	pBlock,
	nitrogenAndSulfur,
	dBlock,
	coordinationCompounds,
	namingComplexes,
	crystalFieldTheory,
	fBlock,
	metallurgy
];

/** Storyboards: curriculum/15-inorganic/ */
const inorganic: ModuleInput = {
	id: 'inorganic',
	num: '15',
	title: 'Inorganic Chemistry',
	color: 'green',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		's-block',
		'p-block',
		'nitrogen-and-sulfur',
		'd-block',
		'coordination-compounds',
		'naming-complexes',
		'crystal-field-theory',
		'f-block',
		'metallurgy'
	])
};

export default inorganic;
