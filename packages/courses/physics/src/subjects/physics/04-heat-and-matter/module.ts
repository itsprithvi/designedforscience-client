import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import particleModel from './01-particle-model';
import temperature from './02-temperature';
import thermalExpansion from './03-thermal-expansion';
import internalEnergyAndHeat from './04-internal-energy-and-heat';
import specificHeat from './05-specific-heat';
import latentHeat from './06-latent-heat';
import calorimetry from './07-calorimetry';
import conductionConvectionRadiation from './08-conduction-convection-radiation';
import gasPressureAndVolume from './09-gas-pressure-and-volume';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	particleModel,
	temperature,
	thermalExpansion,
	internalEnergyAndHeat,
	specificHeat,
	latentHeat,
	calorimetry,
	conductionConvectionRadiation,
	gasPressureAndVolume
];

/** Storyboards: curriculum/04-heat-and-matter/ */
const heatAndMatter: ModuleInput = {
	id: 'heat-and-matter',
	num: '04',
	title: 'Heat & Matter',
	color: 'blue',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'particle-model',
		'temperature',
		'thermal-expansion',
		'internal-energy-and-heat',
		'specific-heat',
		'latent-heat',
		'calorimetry',
		'conduction-convection-radiation',
		'gas-pressure-and-volume'
	])
};

export default heatAndMatter;
