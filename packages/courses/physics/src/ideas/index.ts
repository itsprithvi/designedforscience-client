import type { CaseStudyInput } from '../schema';
import { ideas as partA } from './part-a';
import { ideas as partB } from './part-b';
import { ideas as partC } from './part-c';

/*
 * Big ideas, simplified: famous laws, theories and theorems that people often
 * misunderstand, each explained as simply and as visually as possible. Each
 * is a case study in the "ideas" category (content's IDEAS), played like a
 * lesson; the site shows them under their own "Big ideas" tab. Each <id>.ts
 * file exports one and is listed in a part-*.ts file, in display order.
 */
export const ideaSources: CaseStudyInput[] = [...partA, ...partB, ...partC];
