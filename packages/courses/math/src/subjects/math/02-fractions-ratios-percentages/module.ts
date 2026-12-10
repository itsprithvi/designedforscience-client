import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';

/** Storyboards: curriculum/02-fractions-ratios-percentages/ */
const fractionsRatiosPercentages: ModuleInput = {
	id: 'fractions-ratios-percentages',
	num: '02',
	title: 'Fractions, Decimals, Ratios & Percentages',
	color: 'violet',
	layer: 'beginner',
	lessons: inMapOrder(
		[...partA, ...partB],
		[
			'fractions-as-parts',
			'fraction-of-a-quantity',
			'equivalent-fractions',
			'comparing-fractions',
			'mixed-numbers',
			'adding-subtracting-fractions',
			'multiplying-fractions',
			'dividing-fractions',
			'decimals-and-place-value',
			'decimal-operations',
			'fractions-decimals-percentages',
			'significant-figures-and-bounds',
			'percentages',
			'percentage-change',
			'ratios',
			'proportion-and-unitary-method',
			'rates-and-speed',
			'direct-and-inverse-variation',
			'simple-and-compound-interest'
		]
	)
};

export default fractionsRatiosPercentages;
