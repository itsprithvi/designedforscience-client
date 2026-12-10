import { z } from 'zod';

/** Entity shape is owned by its kit; here we only require a `type`. */
export const entitySchema = z.looseObject({ type: z.string().min(1) });

export const sceneSchema = z.object({
	entities: z.record(z.string(), entitySchema)
});
