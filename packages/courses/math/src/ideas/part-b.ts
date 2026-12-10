import type { CaseStudyInput } from '../schema';
import montyHall from './monty-hall';
import birthdayParadox from './birthday-paradox';
import gamblersFallacy from './gamblers-fallacy';
import bayesTheorem from './bayes-theorem';

/** Big ideas, batch B (in display order). */
export const ideas: CaseStudyInput[] = [montyHall, birthdayParadox, gamblersFallacy, bayesTheorem];
