import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import digestiveEnzymes from './01-digestive-enzymes';
import absorptionAndTheLiver from './02-absorption-and-the-liver';
import respiratorySystem from './03-respiratory-system';
import gasExchangeAndTransport from './04-gas-exchange-and-transport';
import bloodInDetail from './05-blood-in-detail';
import heartInDetail from './06-heart-in-detail';
import circulationDisorders from './07-circulation-disorders';
import nephron from './08-nephron';
import regulatingTheKidney from './09-regulating-the-kidney';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	digestiveEnzymes,
	absorptionAndTheLiver,
	respiratorySystem,
	gasExchangeAndTransport,
	bloodInDetail,
	heartInDetail,
	circulationDisorders,
	nephron,
	regulatingTheKidney
];

/** Course map: curriculum/zoology/README.md, module 06. */
const bodySystemsInDepth: ModuleInput = {
	id: 'body-systems-in-depth',
	num: '06',
	title: 'Body Systems in Depth: Gut, Lungs, Blood, Kidneys',
	color: 'pink',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'digestive-enzymes',
		'absorption-and-the-liver',
		'respiratory-system',
		'gas-exchange-and-transport',
		'blood-in-detail',
		'heart-in-detail',
		'circulation-disorders',
		'nephron',
		'regulating-the-kidney'
	])
};

export default bodySystemsInDepth;
