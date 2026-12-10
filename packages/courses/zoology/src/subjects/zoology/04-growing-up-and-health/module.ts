import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import howAnimalsReproduce from './01-how-animals-reproduce';
import humanReproductionBasics from './02-human-reproduction-basics';
import puberty from './03-puberty';
import inheritanceBasics from './04-inheritance-basics';
import germs from './05-germs';
import bodysDefences from './06-bodys-defences';
import vaccines from './07-vaccines';
import antibiotics from './08-antibiotics';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	howAnimalsReproduce,
	humanReproductionBasics,
	puberty,
	inheritanceBasics,
	germs,
	bodysDefences,
	vaccines,
	antibiotics
];

/** Course map: curriculum/zoology/README.md, module 04. */
const growingUpAndHealth: ModuleInput = {
	id: 'growing-up-and-health',
	num: '04',
	title: 'Growing Up & Staying Well',
	color: 'blue',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'how-animals-reproduce',
		'human-reproduction-basics',
		'puberty',
		'inheritance-basics',
		'germs',
		'bodys-defences',
		'vaccines',
		'antibiotics'
	])
};

export default growingUpAndHealth;
