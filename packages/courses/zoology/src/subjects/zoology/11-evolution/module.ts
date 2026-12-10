import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import originOfLife from './01-origin-of-life';
import darwin from './02-darwin-and-natural-selection';
import evidenceForEvolution from './03-evidence-for-evolution';
import evolutionInAction from './04-evolution-in-action';
import howSpeciesForm from './05-how-species-form';
import historyOfAnimalLife from './06-history-of-animal-life';
import humanEvolution from './07-human-evolution';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	originOfLife,
	darwin,
	evidenceForEvolution,
	evolutionInAction,
	howSpeciesForm,
	historyOfAnimalLife,
	humanEvolution
];

/** Course map: curriculum/zoology/README.md, module 11. */
const evolution: ModuleInput = {
	id: 'evolution',
	num: '11',
	title: 'Evolution',
	color: 'blue',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'origin-of-life',
		'darwin-and-natural-selection',
		'evidence-for-evolution',
		'evolution-in-action',
		'how-species-form',
		'history-of-animal-life',
		'human-evolution'
	])
};

export default evolution;
