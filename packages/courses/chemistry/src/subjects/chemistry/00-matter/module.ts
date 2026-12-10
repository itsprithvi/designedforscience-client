import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatIsChemistry from './01-what-is-chemistry';
import particlesEverywhere from './02-particles-everywhere';
import solidsLiquidsGases from './03-solids-liquids-gases';
import changesOfState from './04-changes-of-state';
import diffusion from './05-diffusion';
import pureSubstancesAndMixtures from './06-pure-substances-and-mixtures';
import solutionsAndSolubility from './07-solutions-and-solubility';
import separatingMixtures from './08-separating-mixtures';
import chromatography from './09-chromatography';
import physicalAndChemicalChange from './10-physical-and-chemical-change';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatIsChemistry,
	particlesEverywhere,
	solidsLiquidsGases,
	changesOfState,
	diffusion,
	pureSubstancesAndMixtures,
	solutionsAndSolubility,
	separatingMixtures,
	chromatography,
	physicalAndChemicalChange
];

/** Storyboards: curriculum/00-matter/ */
const matter: ModuleInput = {
	id: 'matter',
	num: '00',
	title: 'What Things Are Made Of',
	color: 'sand',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-is-chemistry',
		'particles-everywhere',
		'solids-liquids-gases',
		'changes-of-state',
		'diffusion',
		'pure-substances-and-mixtures',
		'solutions-and-solubility',
		'separating-mixtures',
		'chromatography',
		'physical-and-chemical-change'
	])
};

export default matter;
