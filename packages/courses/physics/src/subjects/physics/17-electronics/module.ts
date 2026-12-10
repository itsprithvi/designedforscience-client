import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import semiconductors from './01-semiconductors';
import doping from './02-doping';
import pnJunction from './03-pn-junction';
import rectifiers from './04-rectifiers';
import specialDiodes from './05-special-diodes';
import transistors from './06-transistors';
import logicGates from './07-logic-gates';
import communicationSystems from './08-communication-systems';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	semiconductors,
	doping,
	pnJunction,
	rectifiers,
	specialDiodes,
	transistors,
	logicGates,
	communicationSystems
];

/** Storyboards: curriculum/17-electronics/ */
const electronics: ModuleInput = {
	id: 'electronics',
	num: '17',
	title: 'Electronics',
	color: 'orange',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'semiconductors',
		'doping',
		'pn-junction',
		'rectifiers',
		'special-diodes',
		'transistors',
		'logic-gates',
		'communication-systems'
	])
};

export default electronics;
