import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import drawingOrganicMolecules from './01-drawing-organic-molecules';
import namingOrganicCompounds from './02-naming-organic-compounds';
import functionalGroups from './03-functional-groups';
import structuralIsomers from './04-structural-isomers';
import stereoisomers from './05-stereoisomers';
import curlyArrows from './06-curly-arrows';
import alkanesAndRadicals from './07-alkanes-and-radicals';
import alkenesAndAddition from './08-alkenes-and-addition';
import haloalkanes from './09-haloalkanes';
import alcohols from './10-alcohols';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	drawingOrganicMolecules,
	namingOrganicCompounds,
	functionalGroups,
	structuralIsomers,
	stereoisomers,
	curlyArrows,
	alkanesAndRadicals,
	alkenesAndAddition,
	haloalkanes,
	alcohols
];

/** Storyboards: curriculum/14-organic-foundations/ */
const organicFoundations: ModuleInput = {
	id: 'organic-foundations',
	num: '14',
	title: 'Organic Chemistry Foundations',
	color: 'sand',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'drawing-organic-molecules',
		'naming-organic-compounds',
		'functional-groups',
		'structural-isomers',
		'stereoisomers',
		'curly-arrows',
		'alkanes-and-radicals',
		'alkenes-and-addition',
		'haloalkanes',
		'alcohols'
	])
};

export default organicFoundations;
