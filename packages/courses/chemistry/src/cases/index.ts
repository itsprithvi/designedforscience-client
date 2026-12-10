import type { CaseCategory, CaseStudyInput } from '../schema';
import { ideaSources } from '../ideas';
import haberFertiliser from './haber-fertiliser';
import acidRain from './acid-rain';
import ozoneHole from './ozone-hole';
import airbagGas from './airbag-gas';
import aspirinYield from './aspirin-yield';
import bakingSodaCake from './baking-soda-cake';
import blastFurnace from './blast-furnace';
import fireworkColours from './firework-colours';
import lithiumBattery from './lithium-battery';
import ledColours from './led-colours';
import carbonDating from './carbon-dating';
import curdSetting from './curd-setting';
import rustyGate from './rusty-gate';
import tamarindBrass from './tamarind-brass';
import hardWaterSoap from './hard-water-soap';
import handWarmer from './hand-warmer';
import cementCo2 from './cement-co2';
import petrolCo2 from './petrol-co2';
import turmericStain from './turmeric-stain';
import saltAndIceKulfi from './salt-and-ice-kulfi';
import oceanAcidification from './ocean-acidification';
import antacidTablet from './antacid-tablet';
import bloodBuffer from './blood-buffer';
import fluorideToothpaste from './fluoride-toothpaste';
import mountainAir from './mountain-air';

/*
 * Case studies: everyday things explained with the course's chemistry.
 * Storyboards: curriculum/cases/ (the list and anchor numbers are in its
 * README). Each <id>.ts file exports one case and is listed below, in
 * gallery order: category, then list order.
 */
export const caseCategoryInfo: { id: CaseCategory; title: string; summary: string }[] = [
	{ id: 'kitchen', title: 'In the kitchen', summary: 'Rising cakes, sour curd and salty ice.' },
	{ id: 'home', title: 'At home', summary: 'Rusty gates, hard water, soap and bleach.' },
	{ id: 'body', title: 'Your body', summary: 'Antacids, blood pH and strong teeth.' },
	{ id: 'planet', title: 'The planet', summary: 'Acid rain, the ozone hole and a souring sea.' },
	{ id: 'industry', title: 'Industry', summary: 'Fertiliser, cement and steel.' },
	{ id: 'tech', title: 'Tech', summary: 'Airbags, batteries and fireworks.' },
	{
		id: 'ideas',
		title: 'Big ideas',
		summary: 'The laws behind every reaction, cleared of common mix-ups.'
	}
];

export const caseSources: CaseStudyInput[] = [
	bakingSodaCake,
	curdSetting,
	turmericStain,
	saltAndIceKulfi,
	rustyGate,
	tamarindBrass,
	hardWaterSoap,
	handWarmer,
	antacidTablet,
	bloodBuffer,
	fluorideToothpaste,
	mountainAir,
	oceanAcidification,
	acidRain,
	ozoneHole,
	petrolCo2,
	carbonDating,
	haberFertiliser,
	cementCo2,
	blastFurnace,
	aspirinYield,
	airbagGas,
	lithiumBattery,
	fireworkColours,
	ledColours,
	...ideaSources
];
