/*
 * The 118 elements: symbol, English name, relative atomic mass and where
 * each sits in the 18-column periodic table. Masses are the usual
 * textbook values to 1 decimal place; for elements with no stable isotope
 * the mass number of the longest-lived isotope is given in brackets.
 */

const SYMBOLS =
	'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(
		' '
	);

const NAMES =
	'Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson'.split(
		' '
	);

const MASSES =
	'1.0 4.0 6.9 9.0 10.8 12.0 14.0 16.0 19.0 20.2 23.0 24.3 27.0 28.1 31.0 32.1 35.5 39.9 39.1 40.1 45.0 47.9 50.9 52.0 54.9 55.8 58.9 58.7 63.5 65.4 69.7 72.6 74.9 79.0 79.9 83.8 85.5 87.6 88.9 91.2 92.9 96.0 [98] 101.1 102.9 106.4 107.9 112.4 114.8 118.7 121.8 127.6 126.9 131.3 132.9 137.3 138.9 140.1 140.9 144.2 [145] 150.4 152.0 157.3 158.9 162.5 164.9 167.3 168.9 173.0 175.0 178.5 180.9 183.8 186.2 190.2 192.2 195.1 197.0 200.6 204.4 207.2 209.0 [209] [210] [222] [223] [226] [227] 232.0 231.0 238.0 [237] [244] [243] [247] [247] [251] [252] [257] [258] [259] [266] [267] [268] [269] [270] [269] [278] [281] [282] [285] [286] [289] [290] [293] [294] [294]'.split(
		' '
	);

export type Block = 's' | 'p' | 'd' | 'f';
export type Kind = 'metal' | 'metalloid' | 'non-metal' | 'noble-gas';

export interface Element {
	z: number;
	symbol: string;
	name: string;
	/** Relative atomic mass as printed, e.g. "35.5" or "[226]". */
	mass: string;
	period: number;
	/** 1–18; 3 for the f-block rows (La–Lu, Ac–Lr). */
	group: number;
	block: Block;
	/** Column 0–17 and row 0–6 in the main table; f-block rows are 7 and 8 (columns 2–16). */
	col: number;
	row: number;
	kind: Kind;
}

const METALLOIDS = new Set(['B', 'Si', 'Ge', 'As', 'Sb', 'Te']);
const NON_METALS = new Set(['H', 'C', 'N', 'O', 'F', 'P', 'S', 'Cl', 'Se', 'Br', 'I']);
const NOBLE = new Set(['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn', 'Og']);
const PERIOD_STARTS = [1, 3, 11, 19, 37, 55, 87, 119];

function place(z: number): Pick<Element, 'period' | 'group' | 'block' | 'col' | 'row'> {
	const period = PERIOD_STARTS.findIndex((s, i) => z >= s && z < PERIOD_STARTS[i + 1]!) + 1;
	const i = z - PERIOD_STARTS[period - 1]!;
	const row = period - 1;
	if (period === 1)
		return z === 1
			? { period, group: 1, block: 's', col: 0, row }
			: { period, group: 18, block: 's', col: 17, row };
	if (period <= 3) {
		const group = i < 2 ? i + 1 : i + 11;
		return { period, group, block: i < 2 ? 's' : 'p', col: group - 1, row };
	}
	if (period <= 5) {
		const group = i + 1;
		return { period, group, block: group <= 2 ? 's' : group <= 12 ? 'd' : 'p', col: i, row };
	}
	// Periods 6 and 7: La–Lu and Ac–Lr go in the f-block rows under the table.
	if (i < 2) return { period, group: i + 1, block: 's', col: i, row };
	if (i <= 16) return { period, group: 3, block: 'f', col: i, row: period + 1 };
	const group = i - 13;
	return { period, group, block: group <= 12 ? 'd' : 'p', col: group - 1, row };
}

export const ELEMENTS: Element[] = SYMBOLS.map((symbol, k) => {
	const z = k + 1;
	return {
		z,
		symbol,
		name: NAMES[k]!,
		mass: MASSES[k]!,
		...place(z),
		kind: NOBLE.has(symbol)
			? 'noble-gas'
			: METALLOIDS.has(symbol)
				? 'metalloid'
				: NON_METALS.has(symbol)
					? 'non-metal'
					: 'metal'
	};
});

const BY_SYMBOL = new Map(ELEMENTS.map((e) => [e.symbol, e]));

/** Look an element up by symbol ("Na") or atomic number (11). */
export function element(key: string | number): Element | undefined {
	return typeof key === 'number' ? ELEMENTS[key - 1] : BY_SYMBOL.get(key);
}

/** Electrons per shell in the simple 2, 8, 8 model (up to calcium, Z = 20). */
export function shellsOf(z: number): number[] {
	if (z < 1 || z > 20) throw new Error(`shellsOf: the 2, 8, 8 model covers Z = 1–20, not ${z}`);
	const caps = [2, 8, 8, 2];
	const out: number[] = [];
	let left = z;
	for (const c of caps) {
		if (left <= 0) break;
		out.push(Math.min(c, left));
		left -= c;
	}
	return out;
}

/**
 * Ball colours for molecules, close to the usual CPK scheme but chosen to
 * read on both the light and the dark theme (every ball also has an ink
 * outline). Elements not listed use a metal grey or the default pink.
 */
const BALL: Record<string, string> = {
	H: '#f4f4f4',
	C: '#4b4f56',
	N: '#3a63d8',
	O: '#e0402f',
	F: '#86d45a',
	Cl: '#33b04e',
	Br: '#a8392e',
	I: '#7b35a3',
	S: '#f1c232',
	P: '#f0892a',
	Na: '#8b5cf6',
	K: '#7a3fc7',
	Li: '#b06be0',
	Mg: '#5fb33c',
	Ca: '#3f9a73',
	Fe: '#d9692f',
	Cu: '#c47a3a',
	Zn: '#7d82b5',
	Ag: '#b8bcc4',
	Au: '#e2b13c',
	He: '#58c7d6',
	Ne: '#58c7d6',
	Ar: '#58c7d6',
	Kr: '#58c7d6',
	Xe: '#58c7d6',
	B: '#f0a58a',
	Si: '#c9a46b'
};

/** Text colour that reads on top of a ball of that element. */
export const ballInk = (el: string) =>
	['H', 'F', 'S', 'He', 'Ne', 'Ar', 'Kr', 'Xe', 'Ag', 'Au', 'B', 'Si'].includes(el)
		? '#1d2430'
		: '#ffffff';

export function ballColor(el: string): string {
	if (BALL[el]) return BALL[el];
	const e = element(el);
	return e && e.kind === 'metal' ? '#9aa3ae' : '#d877c6';
}

/** Ball size relative to carbon (roughly the covalent radius). */
export function ballSize(el: string): number {
	const s: Record<string, number> = {
		H: 0.62,
		C: 1,
		N: 0.95,
		O: 0.92,
		F: 0.88,
		Cl: 1.2,
		Br: 1.32,
		I: 1.48,
		S: 1.2,
		P: 1.2,
		Si: 1.25,
		B: 0.98
	};
	if (s[el]) return s[el];
	const e = element(el);
	return e && e.kind === 'metal' ? 1.35 : 1.1;
}
