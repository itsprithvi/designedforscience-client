import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import vectorsInPhysics from './01-vectors-in-physics';
import resolvingVectors from './02-resolving-vectors';
import calculusOfMotion from './03-calculus-of-motion';
import projectileMotion from './04-projectile-motion';
import circularMotion from './05-circular-motion';
import centripetalForce from './06-centripetal-force';
import inclinedPlanes from './07-inclined-planes';
import connectedBodies from './08-connected-bodies';
import collisionsIn2D from './09-collisions-in-2d';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	vectorsInPhysics,
	resolvingVectors,
	calculusOfMotion,
	projectileMotion,
	circularMotion,
	centripetalForce,
	inclinedPlanes,
	connectedBodies,
	collisionsIn2D
];

/** Storyboards: curriculum/07-vectors-and-2d-motion/ */
const vectorsAnd2DMotion: ModuleInput = {
	id: 'vectors-and-2d-motion',
	num: '07',
	title: 'Vectors & Motion in Two Dimensions',
	color: 'sand',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'vectors-in-physics',
		'resolving-vectors',
		'calculus-of-motion',
		'projectile-motion',
		'circular-motion',
		'centripetal-force',
		'inclined-planes',
		'connected-bodies',
		'collisions-in-2d'
	])
};

export default vectorsAnd2DMotion;
