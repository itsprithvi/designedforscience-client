import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';

/** Storyboards: curriculum/10-calculus/ */
const calculus: ModuleInput = {
	id: 'calculus',
	num: '10',
	title: 'Calculus',
	color: 'teal',
	layer: 'advanced',
	lessons: inMapOrder(
		[...partA, ...partB],
		[
			'limits-and-continuity',
			'derivative-as-slope',
			'power-rule',
			'product-quotient-chain-rules',
			'maxima-and-minima',
			'integrals-and-riemann-sums',
			'fundamental-theorem-of-calculus',
			'slope-fields'
		]
	)
};

export default calculus;
