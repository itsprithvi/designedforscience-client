import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';
import { lessons as partC } from './part-c';

/** Storyboards: curriculum/09-sequences-vectors-matrices/ */
const sequencesVectorsMatrices: ModuleInput = {
	id: 'sequences-vectors-matrices',
	num: '09',
	title: 'Sequences, Counting, Complex Numbers, Vectors & Matrices',
	color: 'violet',
	layer: 'advanced',
	lessons: inMapOrder(
		[...partA, ...partB, ...partC],
		[
			'sequences-and-patterns',
			'arithmetic-progressions',
			'geometric-progressions',
			'infinite-geometric-series',
			'counting-principle',
			'permutations',
			'combinations',
			'binomial-theorem',
			'complex-numbers',
			'complex-multiplication',
			'vectors',
			'dot-product',
			'cross-product-and-3d-vectors',
			'matrices',
			'matrices-as-transformations',
			'determinants',
			'lines-and-planes-in-3d'
		]
	)
};

export default sequencesVectorsMatrices;
