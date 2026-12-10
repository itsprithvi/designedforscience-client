import { defineParams } from '@sveltejs/kit/params';
import { isSite } from '#lib/site.ts';

/** Route matchers. [site=site]: /math, /physics, /chemistry, /botany, /zoology: the first segment of every course page. */
export const params = defineParams({
	site: (param) => (isSite(param) ? param : undefined)
});
