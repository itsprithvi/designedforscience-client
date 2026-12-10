import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import pathogensAndDiseases from './01-pathogens-and-diseases';
import innateImmunity from './02-innate-immunity';
import adaptiveImmunity from './03-adaptive-immunity';
import vaccinesInDetail from './04-vaccines-in-detail';
import allergyAndAutoimmunity from './05-allergy-and-autoimmunity';
import hivAndCancer from './06-hiv-and-cancer';
import drugsAndAlcohol from './07-drugs-and-alcohol';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	pathogensAndDiseases,
	innateImmunity,
	adaptiveImmunity,
	vaccinesInDetail,
	allergyAndAutoimmunity,
	hivAndCancer,
	drugsAndAlcohol
];

/** Course map: curriculum/zoology/README.md, module 09. */
const immunityAndDisease: ModuleInput = {
	id: 'immunity-and-disease',
	num: '09',
	title: 'Immunity & Disease',
	color: 'violet',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'pathogens-and-diseases',
		'innate-immunity',
		'adaptive-immunity',
		'vaccines-in-detail',
		'allergy-and-autoimmunity',
		'hiv-and-cancer',
		'drugs-and-alcohol'
	])
};

export default immunityAndDisease;
