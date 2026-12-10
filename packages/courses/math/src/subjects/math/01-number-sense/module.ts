import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';

/** Storyboards: curriculum/01-number-sense/ */
const numberSense: ModuleInput = {
	id: 'number-sense',
	num: '01',
	title: 'Number Sense & Arithmetic',
	color: 'green',
	layer: 'beginner',
	lessons: inMapOrder(
		[...partA, ...partB],
		[
			'place-value',
			'column-addition-and-subtraction',
			'the-number-line',
			'negative-numbers',
			'adding-and-subtracting-integers',
			'multiplying-and-dividing-integers',
			'visual-multiplication',
			'visual-division',
			'order-of-operations',
			'divisibility-rules',
			'factors-and-multiples',
			'prime-and-composite',
			'prime-factorisation',
			'hcf-and-lcm',
			'rounding-and-estimation'
		]
	)
};

export default numberSense;
