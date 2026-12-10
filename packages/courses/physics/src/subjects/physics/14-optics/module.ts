import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import mirrorAndLensFormulas from './01-mirror-and-lens-formulas';
import lensPowerAndCombinations from './02-lens-power-and-combinations';
import opticalInstruments from './03-optical-instruments';
import huygensPrinciple from './04-huygens-principle';
import youngsDoubleSlit from './05-youngs-double-slit';
import diffraction from './06-diffraction';
import diffractionGrating from './07-diffraction-grating';
import polarisation from './08-polarisation';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	mirrorAndLensFormulas,
	lensPowerAndCombinations,
	opticalInstruments,
	huygensPrinciple,
	youngsDoubleSlit,
	diffraction,
	diffractionGrating,
	polarisation
];

/** Storyboards: curriculum/14-optics/ */
const optics: ModuleInput = {
	id: 'optics',
	num: '14',
	title: 'Optics',
	color: 'sand',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'mirror-and-lens-formulas',
		'lens-power-and-combinations',
		'optical-instruments',
		'huygens-principle',
		'youngs-double-slit',
		'diffraction',
		'diffraction-grating',
		'polarisation'
	])
};

export default optics;
