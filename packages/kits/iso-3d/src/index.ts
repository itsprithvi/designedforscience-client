/*
 * Isometric 3D kit: solids for volume, surface area, nets and 3D geometry.
 * Every solid takes an IsoFrame { ox, oy, s }: the scene point of its floor
 * origin and the size of one unit. Use only for genuinely 3D topics.
 *
 * Coordinate-geometry entities (isoAxes, isoVector, isoPolygon, isoLine,
 * isoDot) use the right-handed isoXYZ frame: x toward the lower-left, y
 * toward the lower-right, z straight up. The solids use `iso`, whose first
 * two coordinates run the other way round (w lower-right, d lower-left).
 */
import { defineKit } from '@dfs/engine';
import { isoAxesRenderer } from './entities/axes';
import { isoBoxRenderer } from './entities/box';
import { isoDotRenderer } from './entities/dot';
import { handRuleRenderer } from './entities/hand-rule';
import { isoLineRenderer } from './entities/line';
import { isoPolygonRenderer } from './entities/polygon';
import { isoVectorRenderer } from './entities/vector';
import { netRenderer } from './entities/net';
import { isoPrismRenderer } from './entities/prism';
import { isoConeRenderer, isoCylinderRenderer, isoSphereRenderer } from './entities/round';

export {
	iso,
	isoPath,
	isoEllipse,
	isoXYZ,
	clipLine,
	clipPolygon,
	v3,
	type IsoFrame,
	type V3
} from './iso';
export { isoAxes, type IsoAxesEntity } from './entities/axes';
export { isoVector, type IsoVectorEntity } from './entities/vector';
export { isoPolygon, type IsoPolygonEntity } from './entities/polygon';
export { isoLine, type IsoLineEntity } from './entities/line';
export { isoDot, type IsoDotEntity } from './entities/dot';
export { handRule, type HandRuleEntity } from './entities/hand-rule';
export { isoBox, isoCube, type IsoBoxEntity } from './entities/box';
export { isoPrism, type IsoPrismEntity } from './entities/prism';
export {
	isoCylinder,
	isoCone,
	isoSphere,
	type IsoCylinderEntity,
	type IsoConeEntity,
	type IsoSphereEntity
} from './entities/round';
export { net, cubeCross, type NetEntity, type NetFace } from './entities/net';

export const iso3d = defineKit('iso-3d', {
	isoBox: isoBoxRenderer,
	isoPrism: isoPrismRenderer,
	isoCylinder: isoCylinderRenderer,
	isoCone: isoConeRenderer,
	isoSphere: isoSphereRenderer,
	net: netRenderer,
	isoAxes: isoAxesRenderer,
	isoVector: isoVectorRenderer,
	isoPolygon: isoPolygonRenderer,
	isoLine: isoLineRenderer,
	isoDot: isoDotRenderer,
	handRule: handRuleRenderer
});
