/*
 * Just enough of the DOM for renderers to run in Node: createElementNS,
 * attributes, append and text. `toSvg` serialises the result so tests can
 * inspect it (or write it out to look at).
 */
export class FakeNode {
	attrs: Record<string, string> = {};
	children: (FakeNode | string)[] = [];
	constructor(readonly tagName: string) {}
	setAttribute(k: string, v: string) {
		this.attrs[k] = v;
	}
	getAttribute(k: string) {
		return this.attrs[k] ?? null;
	}
	append(...nodes: (FakeNode | { text: string } | string)[]) {
		for (const n of nodes)
			this.children.push(n instanceof FakeNode ? n : typeof n === 'string' ? n : n.text);
	}
	replaceChildren() {
		this.children = [];
	}
	get textContent(): string {
		return this.children.map((c) => (typeof c === 'string' ? c : c.textContent)).join('');
	}
	/** Every descendant element, depth first. */
	all(): FakeNode[] {
		const out: FakeNode[] = [];
		for (const c of this.children) if (c instanceof FakeNode) out.push(c, ...c.all());
		return out;
	}
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function toSvg(n: FakeNode | string): string {
	if (typeof n === 'string') return esc(n);
	const a = Object.entries(n.attrs)
		.map(([k, v]) => ` ${k}="${esc(v)}"`)
		.join('');
	return `<${n.tagName}${a}>${n.children.map(toSvg).join('')}</${n.tagName}>`;
}

export function installFakeDom() {
	(globalThis as Record<string, unknown>).document = {
		createElementNS: (_ns: string, tag: string) => new FakeNode(tag),
		createTextNode: (text: string) => ({ text })
	};
}
