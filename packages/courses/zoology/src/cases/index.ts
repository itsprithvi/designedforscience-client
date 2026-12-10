import type { CaseCategory, CaseStudyInput } from '../schema';
import { ideaSources } from '../ideas';
import snakebiteAntivenom from './snakebite-antivenom';
import whyFeverHelps from './why-fever-helps';
import whatCprDoes from './what-cpr-does';
import bloodDonation from './blood-donation';
import pregnancyTest from './pregnancy-test';
import lactoseIntolerance from './lactose-intolerance';
import heatwaveHumidity from './heatwave-humidity';
import mosquitoFindsYou from './mosquito-finds-you';
import altitudeSickness from './altitude-sickness';
import jetLag from './jet-lag';
import tigerCensus from './tiger-census';
import vultureCrash from './vulture-crash';

/*
 * Case studies: everyday things explained with the course's zoology.
 * List and anchor numbers: curriculum/zoology/cases/README.md. Each <id>.ts file
 * exports one case and is listed below, in gallery order: category, then list order.
 */
export const caseCategoryInfo: { id: CaseCategory; title: string; summary: string }[] = [
	{ id: 'health', title: 'Your health', summary: 'Antivenom, fever and what CPR really does.' },
	{ id: 'body', title: 'Your body', summary: 'Donating blood and how a pregnancy test works.' },
	{
		id: 'kitchen',
		title: 'In the kitchen',
		summary: 'Why milk upsets some adults but curd does not.'
	},
	{
		id: 'home',
		title: 'At home',
		summary: 'Humid heatwaves and the mosquito that finds you in the dark.'
	},
	{ id: 'travel', title: 'Travel', summary: 'Thin air in Leh and why flying east is harder.' },
	{
		id: 'wild',
		title: 'In the wild',
		summary: 'Counting tigers and the vultures that nearly vanished.'
	},
	{
		id: 'ideas',
		title: 'Big ideas',
		summary: 'Evolution, size and inheritance, without the myths.'
	}
];

export const caseSources: CaseStudyInput[] = [
	snakebiteAntivenom,
	whyFeverHelps,
	whatCprDoes,
	bloodDonation,
	pregnancyTest,
	lactoseIntolerance,
	heatwaveHumidity,
	mosquitoFindsYou,
	altitudeSickness,
	jetLag,
	tigerCensus,
	vultureCrash,
	...ideaSources
];
