import type { LessonInput } from '../../../schema';
import dataAndCharts from './01-data-and-charts';
import meanMedianMode from './02-mean-median-mode';
import spreadAndBoxPlots from './03-spread-and-box-plots';
import standardDeviation from './04-standard-deviation';
import histograms from './05-histograms';
import scatterPlotsAndCorrelation from './06-scatter-plots-and-correlation';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	dataAndCharts,
	meanMedianMode,
	spreadAndBoxPlots,
	standardDeviation,
	histograms,
	scatterPlotsAndCorrelation
];
