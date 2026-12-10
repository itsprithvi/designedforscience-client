import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import searchForGeneticMaterial from './01-search-for-genetic-material';
import doubleHelix from './02-double-helix';
import dnaReplication from './03-dna-replication';
import transcription from './04-transcription';
import geneticCode from './05-genetic-code';
import translation from './06-translation';
import geneRegulation from './07-gene-regulation';
import genomesAndFingerprinting from './08-genomes-and-fingerprinting';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	searchForGeneticMaterial,
	doubleHelix,
	dnaReplication,
	transcription,
	geneticCode,
	translation,
	geneRegulation,
	genomesAndFingerprinting
];

/** Course map: curriculum/botany/README.md, module 11. */
const molecularGenetics: ModuleInput = {
	id: 'molecular-genetics',
	num: '11',
	title: 'Molecular Genetics',
	color: 'blue',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'search-for-genetic-material',
		'double-helix',
		'dna-replication',
		'transcription',
		'genetic-code',
		'translation',
		'gene-regulation',
		'genomes-and-fingerprinting'
	])
};

export default molecularGenetics;
