import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import waterAndLife from './01-water-and-life';
import sugarsAndStarch from './02-sugars-and-starch';
import lipids from './03-lipids';
import proteins from './04-proteins';
import enzymes from './05-enzymes';
import whatAffectsEnzymes from './06-what-affects-enzymes';
import membraneTransport from './07-membrane-transport';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	waterAndLife,
	sugarsAndStarch,
	lipids,
	proteins,
	enzymes,
	whatAffectsEnzymes,
	membraneTransport
];

/** Course map: curriculum/botany/README.md, module 06. */
const biomoleculesAndMembranes: ModuleInput = {
	id: 'biomolecules-and-membranes',
	num: '06',
	title: 'Biomolecules, Enzymes & Membranes',
	color: 'pink',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'water-and-life',
		'sugars-and-starch',
		'lipids',
		'proteins',
		'enzymes',
		'what-affects-enzymes',
		'membrane-transport'
	])
};

export default biomoleculesAndMembranes;
