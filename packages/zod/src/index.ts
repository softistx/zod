// The root re-exports the scalar schemas for now: `@softistx/zod` and
// `@softistx/zod/scalars` are the same names. Later areas (an error map, messages)
// get their own subpath, and the root keeps what a consumer reaches for first.
// `ZOD_JITLESS` is the boot snippet of `@softistx/zod/csp`.
export * from './csp';
export * from './scalars';
export * from './wire';
