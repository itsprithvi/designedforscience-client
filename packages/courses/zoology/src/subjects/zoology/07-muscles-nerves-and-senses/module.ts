import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import howMusclesContract from './01-how-muscles-contract';
import theNerveImpulse from './02-the-nerve-impulse';
import synapses from './03-synapses';
import brainInDetail from './04-brain-in-detail';
import eyeInDetail from './05-eye-in-detail';
import earInDetail from './06-ear-in-detail';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	howMusclesContract,
	theNerveImpulse,
	synapses,
	brainInDetail,
	eyeInDetail,
	earInDetail
];

/** Course map: curriculum/zoology/README.md, module 07. */
const musclesNervesAndSenses: ModuleInput = {
	id: 'muscles-nerves-and-senses',
	num: '07',
	title: 'Muscles, Nerves & Senses in Depth',
	color: 'sand',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'how-muscles-contract',
		'the-nerve-impulse',
		'synapses',
		'brain-in-detail',
		'eye-in-detail',
		'ear-in-detail'
	])
};

export default musclesNervesAndSenses;
