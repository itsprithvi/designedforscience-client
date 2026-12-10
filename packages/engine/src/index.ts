export type { Entity, Scene, Renderer, Registry, Tone } from './types';
export { Stage, type StageOptions } from './stage';
export { diffScenes, interpolate, type SceneDiff } from './diff';
export { ease, timing, lerp, clamp01, phase } from './motion';
export { svg, tone, SVG_NS } from './svg';
export { defineKit, defineRenderer, composeRegistry, type Kit } from './kit';
export { placementTransform, type Placement } from './placement';
