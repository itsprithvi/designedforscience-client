import type { CaseCategory, CaseStudyInput } from '../schema';
import { ideaSources } from '../ideas';
import ambulanceSiren from './ambulance-siren';
import bankedRoad from './banked-road';
import birdsOnWires from './birds-on-wires';
import blueSky from './blue-sky';
import carbonDating from './carbon-dating';
import electricityBill from './electricity-bill';
import fibreOpticInternet from './fibre-optic-internet';
import fuseRating from './fuse-rating';
import gpsClocks from './gps-clocks';
import hydraulicCarLift from './hydraulic-car-lift';
import hydroelectricDam from './hydroelectric-dam';
import icebergTip from './iceberg-tip';
import inductionCooktop from './induction-cooktop';
import lightningDistance from './lightning-distance';
import matkaCooling from './matka-cooling';
import microwaveOven from './microwave-oven';
import moonJump from './moon-jump';
import noiseCancellingHeadphones from './noise-cancelling-headphones';
import nuclearFuel from './nuclear-fuel';
import phoneBattery from './phone-battery';
import phoneCharger from './phone-charger';
import pressureCooker from './pressure-cooker';
import rainbowAngle from './rainbow-angle';
import seatbeltsAndAirbags from './seatbelts-and-airbags';
import solarPanelRoof from './solar-panel-roof';
import stoppingDistance from './stopping-distance';
import sunLosingMass from './sun-losing-mass';
import tsunamiSpeed from './tsunami-speed';
import whyAstronautsFloat from './why-astronauts-float';

/*
 * Case studies: everyday things explained with the course's physics.
 * Storyboards: curriculum/cases/ (the list and anchor numbers are in its
 * README). Each <id>.ts file exports one case and is listed below, in
 * gallery order: category, then list order.
 */
export const caseCategoryInfo: { id: CaseCategory; title: string; summary: string }[] = [
	{
		id: 'transport',
		title: 'Transport',
		summary: 'Seatbelts, stopping distances and passing sirens.'
	},
	{
		id: 'home',
		title: 'At home',
		summary: 'Electricity bills, pressure cookers and microwave ovens.'
	},
	{
		id: 'space',
		title: 'Space',
		summary: 'Floating astronauts, Moon jumps and the shrinking Sun.'
	},
	{ id: 'nature', title: 'Nature', summary: 'Rainbows, blue skies, icebergs and old bones.' },
	{ id: 'energy', title: 'Energy', summary: 'Solar panels and nuclear fuel.' },
	{
		id: 'tech',
		title: 'Tech',
		summary: 'Optical fibres, noise-cancelling headphones and chargers.'
	},
	{
		id: 'ideas',
		title: 'Big ideas',
		summary: 'Relativity, quantum weirdness and entropy, without the myths.'
	}
];

export const caseSources: CaseStudyInput[] = [
	seatbeltsAndAirbags,
	stoppingDistance,
	ambulanceSiren,
	hydraulicCarLift,
	bankedRoad,
	electricityBill,
	fuseRating,
	pressureCooker,
	microwaveOven,
	inductionCooktop,
	matkaCooling,
	whyAstronautsFloat,
	moonJump,
	sunLosingMass,
	gpsClocks,
	rainbowAngle,
	blueSky,
	icebergTip,
	birdsOnWires,
	carbonDating,
	lightningDistance,
	tsunamiSpeed,
	solarPanelRoof,
	nuclearFuel,
	hydroelectricDam,
	fibreOpticInternet,
	noiseCancellingHeadphones,
	phoneCharger,
	phoneBattery,
	...ideaSources
];
