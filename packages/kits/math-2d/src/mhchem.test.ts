import { describe, expect, it } from 'vitest';
import { tex } from './tex';

describe('mhchem', () => {
	it('typesets \\ce and \\pu', () => {
		expect(tex('\\ce{2H2 + O2 -> 2H2O}')).not.toContain('katex-error');
		expect(tex('\\pu{24 dm3 mol-1}')).not.toContain('katex-error');
	});
});
