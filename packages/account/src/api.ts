/*
 * The contract with the shared backend (designedforscience-server, API.md). Every
 * site calls its own domain's /api, which the server routes to the one Go
 * service, so requests are same-origin and carry the sign-in cookie.
 */

/** Which "Designed for" site: progress is kept per site. */
export type Site = 'math' | 'physics' | 'chemistry' | 'botany' | 'zoology' | 'science';

export interface User {
	id: number;
	email: string;
	name: string;
}

/** GET /api/auth/me, and the reply to a successful sign-in. */
export interface Me {
	user: User;
}

/** GET /api/health: what the server has been configured with. */
export interface Health {
	ok: boolean;
	features: { email: boolean; google: boolean };
}

/** One lesson's progress, as stored in the browser and on the server. */
export interface ProgressRow {
	/** Lesson version it refers to; a rewritten lesson starts fresh. */
	version: number;
	/** Steps seen (1-based). */
	seen: number[];
	/** Last step viewed. */
	last: number;
	completedAt: string | null;
	/** When this row last changed (ISO time); used to merge. */
	updatedAt: string;
}

export type ProgressMap = Record<string, ProgressRow>;

/** What a contact-form report is about. */
export type ReportKind = 'lesson' | 'payment' | 'signin' | 'idea' | 'other';

/** POST /api/report (the site is added by the client). */
export interface ReportInput {
	kind: ReportKind;
	/** 10 to 5,000 characters. */
	message: string;
	/** The sender's own address, so the team knows who wrote and can reply. Required,
	 *  except when signed in (the account's address is used if this is empty). */
	email: string;
	/** The page it is about, e.g. /learn/chemistry/moles. Optional. */
	page?: string;
	/** Hidden from people; bots fill it in. Always send it empty. */
	website?: string;
}

/** Error bodies: { error: code }. */
export type ApiErrorCode =
	| 'unauthorized'
	| 'invalid_code'
	| 'too_many_requests'
	| 'bad_request'
	| 'invalid_email'
	| 'server_error';

export class ApiError extends Error {
	constructor(
		readonly status: number,
		readonly code: ApiErrorCode
	) {
		super(`${status} ${code}`);
		this.name = 'ApiError';
	}
}
