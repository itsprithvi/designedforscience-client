import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import multiplicationAsRepeatedAddition from './06-multiplication-as-repeated-addition';
import { lessons as partA } from './part-a';

/** Storyboards: curriculum/00-counting-and-operations/ */
const countingAndOperations: ModuleInput = {
	id: 'counting-and-operations',
	num: '00',
	title: 'Counting & the Four Operations',
	color: 'sand',
	layer: 'beginner',
	lessons: inMapOrder(
		[...partA, multiplicationAsRepeatedAddition],
		[
			'what-is-a-number',
			'comparing-numbers',
			'addition-as-combining',
			'subtraction-as-taking-away',
			'the-equals-sign',
			'multiplication-as-repeated-addition',
			'division-as-sharing',
			'properties-of-operations',
			'even-and-odd'
		]
	)
};

export default countingAndOperations;
