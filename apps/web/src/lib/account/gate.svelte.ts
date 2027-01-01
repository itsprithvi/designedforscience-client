/** Everything is open — no sign-in required. */
export const FREE_STEPS = 2;

export type Gate = 'open';

export const gate = (_open: boolean): Gate => 'open';

export const stepGate = (_open: boolean, _step: number): Gate => 'open';
