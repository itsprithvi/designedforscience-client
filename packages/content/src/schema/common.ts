import { z } from 'zod';

/** Kebab-case id that must never change once published (URLs and progress key on it). */
export const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'ids are kebab-case');

/**
 * The course's three layers, in order. A module belongs to one layer and
 * every lesson in it carries that layer as its level.
 */
export const levels = ['beginner', 'intermediate', 'advanced'] as const;
export const levelSchema = z.enum(levels);
