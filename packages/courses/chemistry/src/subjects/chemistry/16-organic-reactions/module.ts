import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import aldehydesAndKetones from './01-aldehydes-and-ketones';
import nucleophilicAddition from './02-nucleophilic-addition';
import carboxylicAcids from './03-carboxylic-acids';
import esters from './04-esters';
import aminesAndAmides from './05-amines-and-amides';
import benzene from './06-benzene';
import electrophilicSubstitution from './07-electrophilic-substitution';
import polymers from './08-polymers';
import synthesisRoutes from './09-synthesis-routes';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	aldehydesAndKetones,
	nucleophilicAddition,
	carboxylicAcids,
	esters,
	aminesAndAmides,
	benzene,
	electrophilicSubstitution,
	polymers,
	synthesisRoutes
];

/** Storyboards: curriculum/16-organic-reactions/ */
const organicReactions: ModuleInput = {
	id: 'organic-reactions',
	num: '16',
	title: 'Organic Reactions & Synthesis',
	color: 'violet',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'aldehydes-and-ketones',
		'nucleophilic-addition',
		'carboxylic-acids',
		'esters',
		'amines-and-amides',
		'benzene',
		'electrophilic-substitution',
		'polymers',
		'synthesis-routes'
	])
};

export default organicReactions;
