import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import carbohydrates from './01-carbohydrates';
import aminoAcidsAndProteins from './02-amino-acids-and-proteins';
import enzymes from './03-enzymes';
import nucleicAcids from './04-nucleic-acids';
import fatsAndSoaps from './05-fats-and-soaps';
import massSpectrometry from './06-mass-spectrometry';
import infraredSpectroscopy from './07-infrared-spectroscopy';
import nmrSpectroscopy from './08-nmr-spectroscopy';
import chemistryInMedicine from './09-chemistry-in-medicine';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	carbohydrates,
	aminoAcidsAndProteins,
	enzymes,
	nucleicAcids,
	fatsAndSoaps,
	massSpectrometry,
	infraredSpectroscopy,
	nmrSpectroscopy,
	chemistryInMedicine
];

/** Storyboards: curriculum/17-biomolecules-and-analysis/ */
const biomoleculesAndAnalysis: ModuleInput = {
	id: 'biomolecules-and-analysis',
	num: '17',
	title: 'Biomolecules & Analysis',
	color: 'orange',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'carbohydrates',
		'amino-acids-and-proteins',
		'enzymes',
		'nucleic-acids',
		'fats-and-soaps',
		'mass-spectrometry',
		'infrared-spectroscopy',
		'nmr-spectroscopy',
		'chemistry-in-medicine'
	])
};

export default biomoleculesAndAnalysis;
