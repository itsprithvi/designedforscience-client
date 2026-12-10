import type { CaseStudyInput } from '../schema';
import naturalSelection from './natural-selection';
import commonAncestor from './common-ancestor';
import hardyWeinberg from './hardy-weinberg';

/** Big ideas, batch A (in display order). */
export const ideas: CaseStudyInput[] = [naturalSelection, commonAncestor, hardyWeinberg];
