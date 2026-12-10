import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';

/** Storyboards: curriculum/11-statistics-and-probability/ */
const statisticsAndProbability: ModuleInput = {
	id: 'statistics-and-probability',
	num: '11',
	title: 'Statistics & Probability',
	color: 'pink',
	layer: 'advanced',
	lessons: inMapOrder(
		[...partA, ...partB],
		[
			'data-and-charts',
			'mean-median-mode',
			'spread-and-box-plots',
			'standard-deviation',
			'histograms',
			'scatter-plots-and-correlation',
			'probability-basics',
			'sets-and-venn-diagrams',
			'probability-trees',
			'conditional-probability-and-bayes',
			'binomial-distribution',
			'normal-distribution'
		]
	)
};

export default statisticsAndProbability;
