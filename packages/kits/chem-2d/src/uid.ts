let seq = 0;

/** A fresh id for clip paths, masks and patterns, unique within the page. */
export const uid = (prefix: string) => `${prefix}-${(seq = (seq + 1) % 1e9)}`;
