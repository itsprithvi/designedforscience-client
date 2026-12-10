import { describe, expect, it } from 'vitest';
import { plainText, richText } from './tex';

describe('richText', () => {
	it('typesets $…$ spans', () => {
		const out = richText('Area is $x^2$ here');
		expect(out).toContain('katex');
		expect(out.startsWith('Area is ')).toBe(true);
		expect(out.endsWith(' here')).toBe(true);
	});

	it('leaves money alone', () => {
		expect(richText('It costs $5 and $10 today')).toBe('It costs $5 and $10 today');
		expect(richText('Pay \\$3 now')).toBe('Pay $3 now');
	});

	it('does not treat "$ " as an opening delimiter', () => {
		expect(richText('Price: $ 4 or $ 5')).toBe('Price: $ 4 or $ 5');
	});

	it('handles several spans and escaped characters', () => {
		const out = richText('$\\frac{1}{2}$ and $\\$$');
		expect(out.match(/class="katex"/g)?.length).toBe(2);
	});
});

describe('plainText', () => {
	it('turns math into readable text', () => {
		expect(plainText('What is $3 \\times 4$?')).toBe('What is 3 × 4?');
		expect(plainText('Half is $\\frac{1}{2}$')).toBe('Half is 1/2');
		expect(plainText('Costs \\$5 <b>now</b>')).toBe('Costs $5 now');
		expect(plainText('Writing it down: $>$, $<$ and $=$')).toBe('Writing it down: >, < and =');
	});
});
