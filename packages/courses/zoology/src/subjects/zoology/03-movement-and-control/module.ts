import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import skeleton from './01-skeleton';
import musclesAndJoints from './02-muscles-and-joints';
import nervesAndSignals from './03-nerves-and-signals';
import reflexes from './04-reflexes';
import theBrain from './05-the-brain';
import theEye from './06-the-eye';
import earAndBalance from './07-ear-and-balance';
import tasteSmellTouch from './08-taste-smell-touch';
import hormonesIntro from './09-hormones-intro';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	skeleton,
	musclesAndJoints,
	nervesAndSignals,
	reflexes,
	theBrain,
	theEye,
	earAndBalance,
	tasteSmellTouch,
	hormonesIntro
];

/** Course map: curriculum/zoology/README.md, module 03. */
const movementAndControl: ModuleInput = {
	id: 'movement-and-control',
	num: '03',
	title: 'Movement, Nerves & Senses',
	color: 'orange',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'skeleton',
		'muscles-and-joints',
		'nerves-and-signals',
		'reflexes',
		'the-brain',
		'the-eye',
		'ear-and-balance',
		'taste-smell-touch',
		'hormones-intro'
	])
};

export default movementAndControl;
