import type { CaseCategory, CaseStudyInput } from '../schema';
import { ideaSources } from '../ideas';
import { cases as partA } from './part-a';
import { cases as partB } from './part-b';
import { cases as partC } from './part-c';
import { cases as partD } from './part-d';

/*
 * Case studies: everyday things explained with the course's maths.
 * Storyboards: curriculum/cases/. Each <id>.ts file exports one case and is
 * listed in a part-*.ts file (gallery order: category, then list order).
 */
export const caseCategoryInfo: { id: CaseCategory; title: string; summary: string }[] = [
	{ id: 'sport', title: 'Sport', summary: 'Speed guns, run chases and the best angle to shoot.' },
	{ id: 'space', title: 'Space', summary: 'Satellites, GPS and measuring the Earth with a stick.' },
	{ id: 'money', title: 'Money', summary: 'Loans, discounts and how savings grow.' },
	{ id: 'tech', title: 'Tech', summary: 'Screens, maps, check digits and secret messages.' },
	{ id: 'health', title: 'Health & science', summary: 'Medicine, outbreaks and thunderstorms.' },
	{
		id: 'world',
		title: 'Everyday world',
		summary: 'Pizzas, ramps, earthquakes and opinion polls.'
	},
	{
		id: 'ideas',
		title: 'Big ideas',
		summary: 'Famous ideas people often get wrong, from Monty Hall to infinity, made simple.'
	}
];

export const caseSources: CaseStudyInput[] = [
	...partA,
	...partB,
	...partC,
	...partD,
	...ideaSources
];
