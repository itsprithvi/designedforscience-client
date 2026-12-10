import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import bronstedLowry from './01-bronsted-lowry';
import strongAndWeakAcids from './02-strong-and-weak-acids';
import phCalculations from './03-ph-calculations';
import buffers from './04-buffers';
import solubilityProduct from './05-solubility-product';
import oxidationNumbers from './06-oxidation-numbers';
import balancingRedox from './07-balancing-redox';
import galvanicCells from './08-galvanic-cells';
import electrodePotentials from './09-electrode-potentials';
import electrolysis from './10-electrolysis';
import batteriesAndFuelCells from './11-batteries-and-fuel-cells';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	bronstedLowry,
	strongAndWeakAcids,
	phCalculations,
	buffers,
	solubilityProduct,
	oxidationNumbers,
	balancingRedox,
	galvanicCells,
	electrodePotentials,
	electrolysis,
	batteriesAndFuelCells
];

/** Storyboards: curriculum/13-ionic-and-electrochemistry/ */
const ionicAndElectrochemistry: ModuleInput = {
	id: 'ionic-and-electrochemistry',
	num: '13',
	title: 'Ionic Equilibria & Electrochemistry',
	color: 'pink',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'bronsted-lowry',
		'strong-and-weak-acids',
		'ph-calculations',
		'buffers',
		'solubility-product',
		'oxidation-numbers',
		'balancing-redox',
		'galvanic-cells',
		'electrode-potentials',
		'electrolysis',
		'batteries-and-fuel-cells'
	])
};

export default ionicAndElectrochemistry;
