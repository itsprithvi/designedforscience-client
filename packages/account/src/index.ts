/*
 * @dfs/account: what every "Designed for" site needs to talk to the shared
 * backend: typed API calls and progress merging.
 * Framework-free; each site keeps its own reactive state around it.
 */
export * from './api';
export { createClient, type AccountClient, type ClientOptions } from './client';
export { mergeRow, mergeMaps, changedFrom } from './merge';
