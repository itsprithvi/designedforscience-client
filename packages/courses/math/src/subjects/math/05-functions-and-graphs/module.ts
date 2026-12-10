import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';

/** Storyboards: curriculum/05-functions-and-graphs/ */
const functionsAndGraphs: ModuleInput = {
	id: 'functions-and-graphs',
	num: '05',
	title: 'Functions & Graphs',
	color: 'teal',
	layer: 'intermediate',
	lessons: inMapOrder(
		[...partA],
		[
			'what-is-a-function',
			'domain-and-range',
			'plotting-graphs',
			'linear-and-quadratic-graphs',
			'other-graph-shapes',
			'graph-transformations',
			'composite-and-inverse-functions',
			'distance-time-graphs',
			'exponential-and-log-graphs'
		]
	)
};

export default functionsAndGraphs;
