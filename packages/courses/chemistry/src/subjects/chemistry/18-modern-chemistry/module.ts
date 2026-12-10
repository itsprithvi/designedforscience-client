import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import schrodingerAtom from './01-schrodinger-atom';
import molecularOrbitals from './02-molecular-orbitals';
import bandTheory from './03-band-theory';
import colourAndLight from './04-colour-and-light';
import radioactivity from './05-radioactivity';
import nuclearHalfLife from './06-nuclear-half-life';
import fissionAndFusion from './07-fission-and-fusion';
import nanomaterials from './08-nanomaterials';
import greenChemistry from './09-green-chemistry';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	schrodingerAtom,
	molecularOrbitals,
	bandTheory,
	colourAndLight,
	radioactivity,
	nuclearHalfLife,
	fissionAndFusion,
	nanomaterials,
	greenChemistry
];

/** Storyboards: curriculum/18-modern-chemistry/ */
const modernChemistry: ModuleInput = {
	id: 'modern-chemistry',
	num: '18',
	title: 'Quantum, Nuclear & Modern Chemistry',
	color: 'blue',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'schrodinger-atom',
		'molecular-orbitals',
		'band-theory',
		'colour-and-light',
		'radioactivity',
		'nuclear-half-life',
		'fission-and-fusion',
		'nanomaterials',
		'green-chemistry'
	])
};

export default modernChemistry;
