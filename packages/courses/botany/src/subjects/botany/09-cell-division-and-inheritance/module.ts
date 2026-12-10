import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import cellCycleAndMitosis from './01-cell-cycle-and-mitosis';
import meiosis from './02-meiosis';
import mendelsPeas from './03-mendels-peas';
import monohybridCross from './04-monohybrid-cross';
import dihybridCross from './05-dihybrid-cross';
import beyondDominance from './06-beyond-dominance';
import chromosomesCarryGenes from './07-chromosomes-carry-genes';
import linkageAndMaps from './08-linkage-and-maps';
import mutationAndPolyploidy from './09-mutation-and-polyploidy';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	cellCycleAndMitosis,
	meiosis,
	mendelsPeas,
	monohybridCross,
	dihybridCross,
	beyondDominance,
	chromosomesCarryGenes,
	linkageAndMaps,
	mutationAndPolyploidy
];

/** Course map: curriculum/botany/README.md, module 09. */
const cellDivisionAndInheritance: ModuleInput = {
	id: 'cell-division-and-inheritance',
	num: '09',
	title: 'Cell Division & Inheritance',
	color: 'violet',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'cell-cycle-and-mitosis',
		'meiosis',
		'mendels-peas',
		'monohybrid-cross',
		'dihybrid-cross',
		'beyond-dominance',
		'chromosomes-carry-genes',
		'linkage-and-maps',
		'mutation-and-polyploidy'
	])
};

export default cellDivisionAndInheritance;
