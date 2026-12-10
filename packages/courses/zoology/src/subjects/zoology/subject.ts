import type { SubjectInput } from '../../schema';
import hookBeginner from './hooks/hook-beginner';
import hookIntermediate from './hooks/hook-intermediate';
import hookAdvanced from './hooks/hook-advanced';
import animalKingdom from './00-animal-kingdom/module';
import foodAndDigestion from './01-food-and-digestion/module';
import breathBloodAndKidneys from './02-breath-blood-and-kidneys/module';
import movementAndControl from './03-movement-and-control/module';
import growingUpAndHealth from './04-growing-up-and-health/module';
import diversityAndTissues from './05-diversity-and-tissues/module';
import bodySystemsInDepth from './06-body-systems-in-depth/module';
import musclesNervesAndSenses from './07-muscles-nerves-and-senses/module';
import hormonesAndReproduction from './08-hormones-and-reproduction/module';
import immunityAndDisease from './09-immunity-and-disease/module';
import humanGenetics from './10-human-genetics/module';
import evolution from './11-evolution/module';
import behaviourAndConservation from './12-behaviour-and-conservation/module';

/** Modules appear in the order listed here. Course map: curriculum/zoology/README.md */
const zoology: SubjectInput = {
	id: 'zoology',
	title: 'Zoology',
	summary: 'How animals and the human body work, from cells to ecosystems.',
	layers: [
		{
			id: 'beginner',
			title: 'Beginner',
			summary:
				'How animals are built and sorted, and how your own body eats, breathes, moves, senses and grows: the everyday workings of a living body.',
			hook: hookBeginner
		},
		{
			id: 'intermediate',
			title: 'Intermediate',
			summary:
				'Go deeper inside the body: animal diversity and tissues, the gut, lungs, blood and kidneys in depth, nerves and muscles, hormones, reproduction and immunity.',
			hook: hookIntermediate
		},
		{
			id: 'advanced',
			title: 'Advanced',
			summary:
				'How traits pass through families, how evolution shapes every species, and how animals behave, live together and can be saved in the wild.',
			hook: hookAdvanced
		}
	],
	// Modules with no coded lessons yet stay hidden until their first lesson lands.
	modules: [
		animalKingdom,
		foodAndDigestion,
		breathBloodAndKidneys,
		movementAndControl,
		growingUpAndHealth,
		diversityAndTissues,
		bodySystemsInDepth,
		musclesNervesAndSenses,
		hormonesAndReproduction,
		immunityAndDisease,
		humanGenetics,
		evolution,
		behaviourAndConservation
	].filter((m) => m.lessons.length > 0)
};

export default zoology;
