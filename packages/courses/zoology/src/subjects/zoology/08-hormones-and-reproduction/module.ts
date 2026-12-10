import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import endocrineGlands from './01-endocrine-glands';
import hormoneActionAndFeedback from './02-hormone-action-and-feedback';
import bloodSugarAndDiabetes from './03-blood-sugar-and-diabetes';
import stressHormones from './04-stress-hormones';
import reproductiveSystemsAndGametes from './05-reproductive-systems-and-gametes';
import menstrualCycle from './06-menstrual-cycle';
import fertilisationToBirth from './07-fertilisation-to-birth';
import reproductiveHealth from './08-reproductive-health';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	endocrineGlands,
	hormoneActionAndFeedback,
	bloodSugarAndDiabetes,
	stressHormones,
	reproductiveSystemsAndGametes,
	menstrualCycle,
	fertilisationToBirth,
	reproductiveHealth
];

/** Course map: curriculum/zoology/README.md, module 08. */
const hormonesAndReproduction: ModuleInput = {
	id: 'hormones-and-reproduction',
	num: '08',
	title: 'Hormones & Reproduction',
	color: 'green',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'endocrine-glands',
		'hormone-action-and-feedback',
		'blood-sugar-and-diabetes',
		'stress-hormones',
		'reproductive-systems-and-gametes',
		'menstrual-cycle',
		'fertilisation-to-birth',
		'reproductive-health'
	])
};

export default hormonesAndReproduction;
