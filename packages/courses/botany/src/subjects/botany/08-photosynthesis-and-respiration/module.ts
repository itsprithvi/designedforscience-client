import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import pigmentsAndLight from './01-pigments-and-light';
import lightReactions from './02-light-reactions';
import chemiosmosis from './03-chemiosmosis';
import calvinCycle from './04-calvin-cycle';
import c4AndCam from './05-c4-and-cam';
import limitingFactors from './06-limiting-factors';
import glycolysisAndFermentation from './07-glycolysis-and-fermentation';
import aerobicRespiration from './08-aerobic-respiration';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	pigmentsAndLight,
	lightReactions,
	chemiosmosis,
	calvinCycle,
	c4AndCam,
	limitingFactors,
	glycolysisAndFermentation,
	aerobicRespiration
];

/** Course map: curriculum/botany/README.md, module 08. */
const photosynthesisAndRespiration: ModuleInput = {
	id: 'photosynthesis-and-respiration',
	num: '08',
	title: 'Photosynthesis & Respiration',
	color: 'green',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'pigments-and-light',
		'light-reactions',
		'chemiosmosis',
		'calvin-cycle',
		'c4-and-cam',
		'limiting-factors',
		'glycolysis-and-fermentation',
		'aerobic-respiration'
	])
};

export default photosynthesisAndRespiration;
