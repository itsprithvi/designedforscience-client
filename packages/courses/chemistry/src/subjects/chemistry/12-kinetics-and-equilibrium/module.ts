import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import rateOfReaction from './01-rate-of-reaction';
import collisionTheory from './02-collision-theory';
import factorsAffectingRate from './03-factors-affecting-rate';
import catalysts from './04-catalysts';
import rateEquations from './05-rate-equations';
import halfLifeKinetics from './06-half-life-kinetics';
import arrheniusEquation from './07-arrhenius-equation';
import reactionMechanisms from './08-reaction-mechanisms';
import dynamicEquilibrium from './09-dynamic-equilibrium';
import equilibriumConstant from './10-equilibrium-constant';
import leChatelier from './11-le-chatelier';
import haberProcess from './12-haber-process';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	rateOfReaction,
	collisionTheory,
	factorsAffectingRate,
	catalysts,
	rateEquations,
	halfLifeKinetics,
	arrheniusEquation,
	reactionMechanisms,
	dynamicEquilibrium,
	equilibriumConstant,
	leChatelier,
	haberProcess
];

/** Storyboards: curriculum/12-kinetics-and-equilibrium/ */
const kineticsAndEquilibrium: ModuleInput = {
	id: 'kinetics-and-equilibrium',
	num: '12',
	title: 'Kinetics & Equilibrium',
	color: 'teal',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'rate-of-reaction',
		'collision-theory',
		'factors-affecting-rate',
		'catalysts',
		'rate-equations',
		'half-life-kinetics',
		'arrhenius-equation',
		'reaction-mechanisms',
		'dynamic-equilibrium',
		'equilibrium-constant',
		'le-chatelier',
		'haber-process'
	])
};

export default kineticsAndEquilibrium;
