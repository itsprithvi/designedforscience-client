import type { SubjectInput } from '../../schema';
import hookBeginner from './hooks/hook-beginner';
import hookIntermediate from './hooks/hook-intermediate';
import hookAdvanced from './hooks/hook-advanced';
import countingAndOperations from './00-counting-and-operations/module';
import numberSense from './01-number-sense/module';
import fractionsRatiosPercentages from './02-fractions-ratios-percentages/module';
import powersRootsLogs from './03-powers-roots-logs/module';
import algebra from './04-algebra/module';
import functionsAndGraphs from './05-functions-and-graphs/module';
import geometryAndMeasurement from './06-geometry-and-measurement/module';
import coordinateGeometry from './07-coordinate-geometry/module';
import trigonometry from './08-trigonometry/module';
import sequencesVectorsMatrices from './09-sequences-vectors-matrices/module';
import calculus from './10-calculus/module';
import statisticsAndProbability from './11-statistics-and-probability/module';

/** Modules appear in the order listed here. Course map: curriculum/README.md */
const math: SubjectInput = {
	id: 'math',
	title: 'Math',
	summary: 'Numbers, shapes and change, built up from first principles.',
	// Three layers; each module.ts says which one it belongs to. Map: curriculum/hooks/README.md
	layers: [
		{
			id: 'beginner',
			title: 'Beginner',
			summary: 'From counting to powers and logs: the number sense everything else stands on.',
			hook: hookBeginner
		},
		{
			id: 'intermediate',
			title: 'Intermediate',
			summary:
				'Algebra, graphs, shapes and triangles: letters and pictures that solve whole families of problems.',
			hook: hookIntermediate
		},
		{
			id: 'advanced',
			title: 'Advanced',
			summary: 'Counting, vectors, calculus and probability: the maths of change and chance.',
			hook: hookAdvanced
		}
	],
	// Modules with no coded lessons yet stay hidden until their first lesson lands.
	modules: [
		countingAndOperations,
		numberSense,
		fractionsRatiosPercentages,
		powersRootsLogs,
		algebra,
		functionsAndGraphs,
		geometryAndMeasurement,
		coordinateGeometry,
		trigonometry,
		sequencesVectorsMatrices,
		calculus,
		statisticsAndProbability
	].filter((m) => m.lessons.length > 0)
};

export default math;
