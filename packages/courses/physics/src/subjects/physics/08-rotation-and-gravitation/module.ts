import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import torque from './01-torque';
import equilibriumAndCentreOfMass from './02-equilibrium-and-centre-of-mass';
import rotationalMotion from './03-rotational-motion';
import momentOfInertia from './04-moment-of-inertia';
import angularMomentum from './05-angular-momentum';
import rollingMotion from './06-rolling-motion';
import universalGravitation from './07-universal-gravitation';
import gravitationalFieldAndPotential from './08-gravitational-field-and-potential';
import orbitsAndEscapeVelocity from './09-orbits-and-escape-velocity';
import keplersLaws from './10-keplers-laws';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	torque,
	equilibriumAndCentreOfMass,
	rotationalMotion,
	momentOfInertia,
	angularMomentum,
	rollingMotion,
	universalGravitation,
	gravitationalFieldAndPotential,
	orbitsAndEscapeVelocity,
	keplersLaws
];

/** Storyboards: curriculum/08-rotation-and-gravitation/ */
const rotationAndGravitation: ModuleInput = {
	id: 'rotation-and-gravitation',
	num: '08',
	title: 'Rotation & Gravitation',
	color: 'green',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'torque',
		'equilibrium-and-centre-of-mass',
		'rotational-motion',
		'moment-of-inertia',
		'angular-momentum',
		'rolling-motion',
		'universal-gravitation',
		'gravitational-field-and-potential',
		'orbits-and-escape-velocity',
		'keplers-laws'
	])
};

export default rotationAndGravitation;
