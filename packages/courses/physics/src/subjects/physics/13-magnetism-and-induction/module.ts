import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import magneticForceOnCharges from './01-magnetic-force-on-charges';
import chargesInMagneticFields from './02-charges-in-magnetic-fields';
import fieldOfACurrent from './03-field-of-a-current';
import amperesLaw from './04-amperes-law';
import forceBetweenCurrents from './05-force-between-currents';
import magneticMaterials from './06-magnetic-materials';
import faradaysLaw from './07-faradays-law';
import lenzsLaw from './08-lenzs-law';
import inductance from './09-inductance';
import alternatingCurrent from './10-alternating-current';
import lcrCircuits from './11-lcr-circuits';
import electromagneticWaves from './12-electromagnetic-waves';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	magneticForceOnCharges,
	chargesInMagneticFields,
	fieldOfACurrent,
	amperesLaw,
	forceBetweenCurrents,
	magneticMaterials,
	faradaysLaw,
	lenzsLaw,
	inductance,
	alternatingCurrent,
	lcrCircuits,
	electromagneticWaves
];

/** Storyboards: curriculum/13-magnetism-and-induction/ */
const magnetismAndInduction: ModuleInput = {
	id: 'magnetism-and-induction',
	num: '13',
	title: 'Magnetism & Electromagnetic Induction',
	color: 'pink',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'magnetic-force-on-charges',
		'charges-in-magnetic-fields',
		'field-of-a-current',
		'amperes-law',
		'force-between-currents',
		'magnetic-materials',
		'faradays-law',
		'lenzs-law',
		'inductance',
		'alternating-current',
		'lcr-circuits',
		'electromagnetic-waves'
	])
};

export default magnetismAndInduction;
