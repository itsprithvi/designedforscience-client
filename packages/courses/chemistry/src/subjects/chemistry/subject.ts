import type { SubjectInput } from '../../schema';
import hookBeginner from './hooks/hook-beginner';
import hookIntermediate from './hooks/hook-intermediate';
import hookAdvanced from './hooks/hook-advanced';
import matter from './00-matter/module';
import atomsAndElements from './01-atoms-and-elements/module';
import periodicTable from './02-periodic-table/module';
import bonding from './03-bonding/module';
import reactionsAndEquations from './04-reactions-and-equations/module';
import acidsBasesSalts from './05-acids-bases-salts/module';
import metalsCarbonPlanet from './06-metals-carbon-planet/module';
import moleAndStoichiometry from './07-mole-and-stoichiometry/module';
import atomicStructure from './08-atomic-structure/module';
import bondingAndShapes from './09-bonding-and-shapes/module';
import statesAndSolutions from './10-states-and-solutions/module';
import thermodynamics from './11-thermodynamics/module';
import kineticsAndEquilibrium from './12-kinetics-and-equilibrium/module';
import ionicAndElectrochemistry from './13-ionic-and-electrochemistry/module';
import organicFoundations from './14-organic-foundations/module';
import inorganic from './15-inorganic/module';
import organicReactions from './16-organic-reactions/module';
import biomoleculesAndAnalysis from './17-biomolecules-and-analysis/module';
import modernChemistry from './18-modern-chemistry/module';

/** Modules appear in the order listed here. Course map: curriculum/README.md */
const chemistry: SubjectInput = {
	id: 'chemistry',
	title: 'Chemistry',
	summary: 'What everything is made of and how it changes, built up from atoms.',
	// Three layers; each module.ts says which one it belongs to. Map: curriculum/hooks/README.md
	layers: [
		{
			id: 'beginner',
			title: 'Beginner',
			summary:
				'Particles, atoms, the periodic table, bonding, reactions, acids and metals: the chemistry of everyday things.',
			hook: hookBeginner
		},
		{
			id: 'intermediate',
			title: 'Intermediate',
			summary:
				'Moles, orbitals, molecular shapes, gases, energy, rates, equilibrium, electrochemistry and organic chemistry: the tools of Classes 11–12 and A Level.',
			hook: hookIntermediate
		},
		{
			id: 'advanced',
			title: 'Advanced',
			summary:
				'Transition metals, organic synthesis, the molecules of life, spectroscopy and quantum chemistry.',
			hook: hookAdvanced
		}
	],
	// Modules with no coded lessons yet stay hidden until their first lesson lands.
	modules: [
		matter,
		atomsAndElements,
		periodicTable,
		bonding,
		reactionsAndEquations,
		acidsBasesSalts,
		metalsCarbonPlanet,
		moleAndStoichiometry,
		atomicStructure,
		bondingAndShapes,
		statesAndSolutions,
		thermodynamics,
		kineticsAndEquilibrium,
		ionicAndElectrochemistry,
		organicFoundations,
		inorganic,
		organicReactions,
		biomoleculesAndAnalysis,
		modernChemistry
	].filter((m) => m.lessons.length > 0)
};

export default chemistry;
