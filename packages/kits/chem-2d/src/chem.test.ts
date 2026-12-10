import { describe, expect, it } from 'vitest';
import { ELEMENTS, element, shellsOf } from './elements';
import { shellAngles } from './entities/atom';
import { preset, presetNames } from './entities/molecule';
import { periodicTable, tableCell } from './entities/periodic-table';
import { particleLayout } from './entities/particles';
import { profileEnergy } from './entities/energy-profile';
import { phColor } from './entities/spectrum';

describe('elements', () => {
	it('has 118 elements with names and masses', () => {
		expect(ELEMENTS).toHaveLength(118);
		for (const e of ELEMENTS) {
			expect(e.name).toBeTruthy();
			expect(e.mass).toMatch(/^(\d+\.\d|\[\d+\])$/);
		}
	});
	it('places elements in the right group and period', () => {
		const check = (s: string, group: number, period: number, block: string) => {
			const e = element(s)!;
			expect([e.group, e.period, e.block]).toEqual([group, period, block]);
		};
		check('H', 1, 1, 's');
		check('He', 18, 1, 's');
		check('Na', 1, 3, 's');
		check('Cl', 17, 3, 'p');
		check('Fe', 8, 4, 'd');
		check('Br', 17, 4, 'p');
		check('Ag', 11, 5, 'd');
		check('La', 3, 6, 'f');
		check('Hf', 4, 6, 'd');
		check('Au', 11, 6, 'd');
		check('Rn', 18, 6, 'p');
		check('U', 3, 7, 'f');
		check('Og', 18, 7, 'p');
		expect(element('Cl')!.mass).toBe('35.5');
		expect(element(26)!.symbol).toBe('Fe');
	});
	it('no two elements share a cell', () => {
		const t = periodicTable(0, 0, { fBlock: true });
		const seen = new Set<string>();
		for (const e of ELEMENTS) {
			const c = tableCell(t, e)!;
			const k = `${c.col},${c.row}`;
			expect(seen.has(k)).toBe(false);
			seen.add(k);
		}
	});
	it('gives 2, 8, 8 shells', () => {
		expect(shellsOf(11)).toEqual([2, 8, 1]);
		expect(shellsOf(18)).toEqual([2, 8, 8]);
		expect(shellsOf(20)).toEqual([2, 8, 8, 2]);
		expect(() => shellsOf(26)).toThrow();
	});
});

describe('entities', () => {
	it('spaces electrons on a shell', () => {
		expect(shellAngles(2, 40)).toEqual([90, 270]);
		expect(shellAngles(8, 64)).toHaveLength(8);
		expect(new Set(shellAngles(8, 64).map((a) => a.toFixed(3))).size).toBe(8);
	});
	it('builds every preset with valid bonds', () => {
		for (const name of presetNames) {
			const p = preset(name);
			expect(p.xy).toHaveLength(p.els.length * 2);
			for (let k = 0; k < p.bonds.length; k += 3) {
				expect(p.bonds[k]).toBeLessThan(p.els.length);
				expect(p.bonds[k + 1]).toBeLessThan(p.els.length);
			}
		}
		// Water's H–O–H angle is 104.5°.
		const w = preset('water', 1);
		const v = (i: number) => [w.xy[2 * i]! - w.xy[0]!, w.xy[2 * i + 1]! - w.xy[1]!];
		const [a, b] = [v(1), v(2)];
		const ang =
			(Math.acos(
				(a[0]! * b[0]! + a[1]! * b[1]!) / Math.hypot(a[0]!, a[1]!) / Math.hypot(b[0]!, b[1]!)
			) *
				180) /
			Math.PI;
		expect(ang).toBeCloseTo(104.5, 1);
	});
	it('keeps particles inside their box in every state', () => {
		const l = particleLayout(300, 200, 30, 10, 3);
		for (const pts of [l.solid, l.liquid, l.gas])
			for (const [x, y] of pts) {
				expect(x).toBeGreaterThanOrEqual(10);
				expect(x).toBeLessThanOrEqual(290);
				expect(y).toBeGreaterThanOrEqual(10);
				expect(y).toBeLessThanOrEqual(190);
			}
	});
	it('energy profile passes through its levels', () => {
		expect(profileEnergy(40, 15, 80, 0)).toBe(40);
		expect(profileEnergy(40, 15, 80, 0.5)).toBeCloseTo(80);
		expect(profileEnergy(40, 15, 80, 1)).toBe(15);
	});
	it('colours the pH scale', () => {
		expect(phColor(0)).toMatch(/^rgb/);
		expect(phColor(14)).toBe('rgb(92, 42, 122)');
	});
});
