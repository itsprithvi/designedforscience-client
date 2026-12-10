import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';

/** Storyboards: curriculum/03-powers-roots-logs/ */
const powersRootsLogs: ModuleInput = {
	id: 'powers-roots-logs',
	num: '03',
	title: 'Powers, Roots & Logarithms',
	color: 'orange',
	layer: 'beginner',
	lessons: inMapOrder(
		[...partA],
		[
			'exponents',
			'laws-of-exponents',
			'squares-cubes-and-roots',
			'fractional-exponents',
			'scientific-notation',
			'irrational-numbers-and-surds',
			'number-systems',
			'logarithms',
			'laws-of-logarithms'
		]
	)
};

export default powersRootsLogs;
