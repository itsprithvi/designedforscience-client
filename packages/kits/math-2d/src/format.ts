/** Number label for the stage: rounds float noise, uses a true minus sign. */
export function formatNumber(v: number) {
	const r = Math.round(v * 1000) / 1000;
	return r < 0 ? `−${Math.abs(r)}` : String(r);
}
