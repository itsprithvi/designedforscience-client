import type { CaseStudyInput } from '../schema';
import avogadrosLaw from './avogadros-law';
import gasLawsSimplified from './gas-laws-simplified';
import bondEnergy from './bond-energy';
import phScaleSimplified from './ph-scale-simplified';

/** Big ideas, batch B (in display order). */
export const ideas: CaseStudyInput[] = [
	avogadrosLaw,
	gasLawsSimplified,
	bondEnergy,
	phScaleSimplified
];
