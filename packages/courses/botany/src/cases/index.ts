import type { CaseCategory, CaseStudyInput } from '../schema';
import { ideaSources } from '../ideas';
import bananaPaperBag from './banana-paper-bag';
import blackTea from './black-tea';
import onionTears from './onion-tears';
import saltedPickle from './salted-pickle';
import monsoonPaddy from './monsoon-paddy';
import pulsesAndSoil from './pulses-and-soil';
import virusFreePlantlets from './virus-free-plantlets';
import btCottonResistance from './bt-cotton-resistance';
import seedKnowsUp from './seed-knows-up';
import alphonsoClones from './alphonso-clones';
import treeRingClock from './tree-ring-clock';
import mangroveRoots from './mangrove-roots';

/*
 * Case studies: everyday things explained with the course's botany.
 * List and anchor numbers: curriculum/botany/cases/README.md. Each <id>.ts file
 * exports one case and is listed below, in gallery order: category, then list order.
 */
export const caseCategoryInfo: { id: CaseCategory; title: string; summary: string }[] = [
	{
		id: 'kitchen',
		title: 'In the kitchen',
		summary: 'Ripening bananas, black tea, onion tears and pickles.'
	},
	{
		id: 'farm',
		title: 'On the farm',
		summary: 'Flooded paddy, pulses that feed the soil, clean seed potatoes and Bt cotton.'
	},
	{
		id: 'garden',
		title: 'In the garden',
		summary: 'How a seed knows which way is up, and why Alphonso is grafted.'
	},
	{
		id: 'forest',
		title: 'Forests and coasts',
		summary: 'Tree rings that tell the time and mangroves that drink the sea.'
	},
	{
		id: 'ideas',
		title: 'Big ideas',
		summary: 'Big ideas about plants that most people have backwards.'
	}
];

export const caseSources: CaseStudyInput[] = [
	bananaPaperBag,
	blackTea,
	onionTears,
	saltedPickle,
	monsoonPaddy,
	pulsesAndSoil,
	virusFreePlantlets,
	btCottonResistance,
	seedKnowsUp,
	alphonsoClones,
	treeRingClock,
	mangroveRoots,
	...ideaSources
];
