import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import acidsAndBasesAroundUs from './01-acids-and-bases-around-us';
import indicators from './02-indicators';
import phScale from './03-ph-scale';
import neutralisation from './04-neutralisation';
import acidsAndMetals from './05-acids-and-metals';
import makingSalts from './06-making-salts';
import everydaySalts from './07-everyday-salts';
import titration from './08-titration';
import testsForIons from './09-tests-for-ions';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	acidsAndBasesAroundUs,
	indicators,
	phScale,
	neutralisation,
	acidsAndMetals,
	makingSalts,
	everydaySalts,
	titration,
	testsForIons
];

/** Storyboards: curriculum/05-acids-bases-salts/ */
const acidsBasesSalts: ModuleInput = {
	id: 'acids-bases-salts',
	num: '05',
	title: 'Acids, Bases & Salts',
	color: 'teal',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'acids-and-bases-around-us',
		'indicators',
		'ph-scale',
		'neutralisation',
		'acids-and-metals',
		'making-salts',
		'everyday-salts',
		'titration',
		'tests-for-ions'
	])
};

export default acidsBasesSalts;
