/*
 * Flat-2D chemistry kit: atoms with shells, molecules, the periodic table,
 * glassware and burners, particle boxes, energy profiles, orbitals,
 * spectra and the pH scale. Built on the math-2d drawing helpers, so
 * labels accept `$…$` math and `\ce{…}` chemistry.
 */
import { defineKit } from '@dfs/engine';
import { atomRenderer } from './entities/atom';
import { moleculeRenderer } from './entities/molecule';
import { periodicTableRenderer } from './entities/periodic-table';
import { burnerRenderer, glassRenderer } from './entities/glassware';
import { particleBoxRenderer } from './entities/particles';
import { energyProfileRenderer } from './entities/energy-profile';
import { orbitalBoxesRenderer, orbitalRenderer } from './entities/orbital';
import { phScaleRenderer, spectrumRenderer } from './entities/spectrum';

export {
	ELEMENTS,
	element,
	shellsOf,
	ballColor,
	ballSize,
	type Element,
	type Block,
	type Kind
} from './elements';
export { atom, atomRadius, shellAngles, shellRadius, type AtomEntity } from './entities/atom';
export {
	molecule,
	moleculeAtom,
	moleculeAtomR,
	preset,
	presetNames,
	type MoleculeEntity,
	type MoleculeSpec,
	type PresetName
} from './entities/molecule';
export {
	periodicTable,
	cellCentre,
	tableCell,
	tableSize,
	type PeriodicTableEntity
} from './entities/periodic-table';
export { glass, burner, type GlassEntity, type BurnerEntity } from './entities/glassware';
export { particleBox, particleLayout, type ParticleBoxEntity } from './entities/particles';
export { energyProfile, profileEnergy, type EnergyProfileEntity } from './entities/energy-profile';
export {
	orbital,
	orbitalBoxes,
	subshellX,
	type OrbitalEntity,
	type OrbitalBoxesEntity
} from './entities/orbital';
export {
	spectrum,
	phScale,
	phColor,
	wavelengthColor,
	type SpectrumEntity,
	type PhScaleEntity
} from './entities/spectrum';

export const chem2d = defineKit('chem-2d', {
	atom: atomRenderer,
	molecule: moleculeRenderer,
	periodicTable: periodicTableRenderer,
	glass: glassRenderer,
	burner: burnerRenderer,
	particleBox: particleBoxRenderer,
	energyProfile: energyProfileRenderer,
	orbital: orbitalRenderer,
	orbitalBoxes: orbitalBoxesRenderer,
	spectrum: spectrumRenderer,
	phScale: phScaleRenderer
});
