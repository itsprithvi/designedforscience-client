import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import buildingTheTable from './01-building-the-table';
import groupsAndPeriods from './02-groups-and-periods';
import metalsAndNonMetals from './03-metals-and-non-metals';
import alkaliMetals from './04-alkali-metals';
import halogens from './05-halogens';
import nobleGases from './06-noble-gases';
import transitionMetals from './07-transition-metals';
import periodicTrends from './08-periodic-trends';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	buildingTheTable,
	groupsAndPeriods,
	metalsAndNonMetals,
	alkaliMetals,
	halogens,
	nobleGases,
	transitionMetals,
	periodicTrends
];

/** Storyboards: curriculum/02-periodic-table/ */
const periodicTable: ModuleInput = {
	id: 'periodic-table',
	num: '02',
	title: 'The Periodic Table',
	color: 'violet',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'building-the-table',
		'groups-and-periods',
		'metals-and-non-metals',
		'alkali-metals',
		'halogens',
		'noble-gases',
		'transition-metals',
		'periodic-trends'
	])
};

export default periodicTable;
