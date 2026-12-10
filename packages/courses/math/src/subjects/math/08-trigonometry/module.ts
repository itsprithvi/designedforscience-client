import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';

/** Storyboards: curriculum/08-trigonometry/ */
const trigonometry: ModuleInput = {
	id: 'trigonometry',
	num: '08',
	title: 'Trigonometry',
	color: 'orange',
	layer: 'intermediate',
	lessons: inMapOrder(
		[...partA, ...partB],
		[
			'trig-ratios',
			'special-angles',
			'heights-and-distances',
			'bearings',
			'radians',
			'the-unit-circle',
			'trig-graphs',
			'trig-identities',
			'sine-and-cosine-rules',
			'inverse-trig-functions'
		]
	)
};

export default trigonometry;
