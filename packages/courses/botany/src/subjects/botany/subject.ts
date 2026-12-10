import type { SubjectInput } from '../../schema';
import hookBeginner from './hooks/hook-beginner';
import hookIntermediate from './hooks/hook-intermediate';
import hookAdvanced from './hooks/hook-advanced';
import livingWorld from './00-living-world/module';
import theCell from './01-the-cell/module';
import plantKingdom from './02-plant-kingdom/module';
import howPlantsLive from './03-how-plants-live/module';
import flowersSeedsFruits from './04-flowers-seeds-fruits/module';
import plantsInEcosystems from './05-plants-in-ecosystems/module';
import biomoleculesAndMembranes from './06-biomolecules-and-membranes/module';
import anatomyAndTransport from './07-anatomy-and-transport/module';
import photosynthesisAndRespiration from './08-photosynthesis-and-respiration/module';
import cellDivisionAndInheritance from './09-cell-division-and-inheritance/module';
import growthAndReproduction from './10-growth-and-reproduction/module';
import molecularGenetics from './11-molecular-genetics/module';
import plantBiotechnology from './12-plant-biotechnology/module';
import plantsPeoplePlanet from './13-plants-people-planet/module';

/** Modules appear in the order listed here. Course map: curriculum/botany/README.md */
const botany: SubjectInput = {
	id: 'botany',
	title: 'Botany',
	summary: 'How plants live, grow, reproduce and feed the world, from cells to forests.',
	layers: [
		{
			id: 'beginner',
			title: 'Beginner',
			summary:
				'Find out what makes something alive, how a plant builds itself out of air and water using light, and why flowers, seeds and food webs work the way they do.',
			hook: hookBeginner
		},
		{
			id: 'intermediate',
			title: 'Intermediate',
			summary:
				'Go inside the plant, from the molecules and pipes that keep it running to the chromosomes, hormones and genes that decide how it grows and breeds.',
			hook: hookIntermediate
		},
		{
			id: 'advanced',
			title: 'Advanced',
			summary:
				'See how people read, copy and change plant DNA, and how plants feed us, give us medicines and shape the climate we all live in.',
			hook: hookAdvanced
		}
	],
	// Modules with no coded lessons yet stay hidden until their first lesson lands.
	modules: [
		livingWorld,
		theCell,
		plantKingdom,
		howPlantsLive,
		flowersSeedsFruits,
		plantsInEcosystems,
		biomoleculesAndMembranes,
		anatomyAndTransport,
		photosynthesisAndRespiration,
		cellDivisionAndInheritance,
		growthAndReproduction,
		molecularGenetics,
		plantBiotechnology,
		plantsPeoplePlanet
	].filter((m) => m.lessons.length > 0)
};

export default botany;
