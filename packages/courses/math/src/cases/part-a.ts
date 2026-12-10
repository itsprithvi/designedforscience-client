import type { CaseStudyInput } from '../schema';
import bowlingSpeed from './bowling-speed';
import runChase from './run-chase';
import bestKickingAngle from './best-kicking-angle';
import ballTracking from './ball-tracking';
import geostationaryOrbit from './geostationary-orbit';
import gpsPosition from './gps-position';

/* Case studies coded by one contributor; index.ts merges the parts. */
export const cases: CaseStudyInput[] = [
	bowlingSpeed,
	runChase,
	bestKickingAngle,
	ballTracking,
	geostationaryOrbit,
	gpsPosition
];
