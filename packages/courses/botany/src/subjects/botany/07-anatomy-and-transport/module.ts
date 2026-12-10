import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import plantTissues from './01-plant-tissues';
import insideRootsStemsLeaves from './02-inside-roots-stems-leaves';
import secondaryGrowth from './03-secondary-growth';
import waterPotential from './04-water-potential';
import fromSoilToRoot from './05-from-soil-to-root';
import cohesionTension from './06-cohesion-tension';
import stomatalControl from './07-stomatal-control';
import phloemTransport from './08-phloem-transport';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	plantTissues,
	insideRootsStemsLeaves,
	secondaryGrowth,
	waterPotential,
	fromSoilToRoot,
	cohesionTension,
	stomatalControl,
	phloemTransport
];

/** Course map: curriculum/botany/README.md, module 07. */
const anatomyAndTransport: ModuleInput = {
	id: 'anatomy-and-transport',
	num: '07',
	title: 'Plant Anatomy & Transport',
	color: 'sand',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'plant-tissues',
		'inside-roots-stems-leaves',
		'secondary-growth',
		'water-potential',
		'from-soil-to-root',
		'cohesion-tension',
		'stomatal-control',
		'phloem-transport'
	])
};

export default anatomyAndTransport;
