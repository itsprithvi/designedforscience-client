import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whyWeBreathe from './01-why-we-breathe';
import lungsAndBreathing from './02-lungs-and-breathing';
import breathingInOtherAnimals from './03-breathing-in-other-animals';
import blood from './04-blood';
import heart from './05-heart';
import bloodVessels from './06-blood-vessels';
import kidneysAndUrine from './07-kidneys-and-urine';
import keepingWarmAndCool from './08-keeping-warm-and-cool';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whyWeBreathe,
	lungsAndBreathing,
	breathingInOtherAnimals,
	blood,
	heart,
	bloodVessels,
	kidneysAndUrine,
	keepingWarmAndCool
];

/** Course map: curriculum/zoology/README.md, module 02. */
const breathBloodAndKidneys: ModuleInput = {
	id: 'breath-blood-and-kidneys',
	num: '02',
	title: 'Breath, Blood & Kidneys',
	color: 'violet',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'why-we-breathe',
		'lungs-and-breathing',
		'breathing-in-other-animals',
		'blood',
		'heart',
		'blood-vessels',
		'kidneys-and-urine',
		'keeping-warm-and-cool'
	])
};

export default breathBloodAndKidneys;
