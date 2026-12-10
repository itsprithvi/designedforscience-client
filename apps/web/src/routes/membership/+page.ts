import { redirect } from '@sveltejs/kit';

/** The old membership page: everything is free now, so it points to support. */
export const load = () => redirect(308, '/support');
