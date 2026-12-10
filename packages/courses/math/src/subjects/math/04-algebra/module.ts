import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';

/** Storyboards: curriculum/04-algebra/ */
const algebra: ModuleInput = {
	id: 'algebra',
	num: '04',
	title: 'Algebra & Equations',
	color: 'blue',
	layer: 'intermediate',
	lessons: inMapOrder(
		[...partA, ...partB],
		[
			'variables-and-expressions',
			'substitution',
			'simplifying-expressions',
			'expanding-brackets',
			'forming-equations',
			'solving-linear-equations',
			'rearranging-formulae',
			'algebraic-identities',
			'factorisation',
			'linear-inequalities',
			'simultaneous-equations',
			'solving-quadratics-by-factoring',
			'completing-the-square',
			'quadratic-formula',
			'polynomials',
			'linear-programming'
		]
	)
};

export default algebra;
