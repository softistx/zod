# @softistx/zod

## 0.4.0

### Minor Changes

- [#46](https://github.com/softistx/zod/pull/46) [`1bb68bc`](https://github.com/softistx/zod/commit/1bb68bc8e3c1192b9bfaff48019d327febb6817d) Thanks [@SteveGT96](https://github.com/SteveGT96)! - - A bundle now keeps only the scalars it imports: the package declares `sideEffects: false` and builds each scalar as its own module ([#13](https://github.com/softistx/zod/issues/13)).
  - New `scalarExportNames`, from each GraphQL scalar name to its export name ([#14](https://github.com/softistx/zod/issues/14)).
  - New `dateTimeWireSchema`, `timestampWireSchema`, `bigIntWireSchema` and `longWireSchema`, also on `@softistx/zod/wire`: the codecs' checks, the wire value kept ([#12](https://github.com/softistx/zod/issues/12)).

## 0.3.2

### Patch Changes

- [#41](https://github.com/softistx/zod/pull/41) [`67d1633`](https://github.com/softistx/zod/commit/67d16330603ea6f0bff85c46724abd6d8c13c8e0) Thanks [@SteveGT96](https://github.com/SteveGT96)! - publish publicly on npmjs

## 0.3.1

### Patch Changes

- [#29](https://github.com/softistx/nxgt-zod/pull/29) [`f0aed8e`](https://github.com/softistx/nxgt-zod/commit/f0aed8e3411228d53f16f884a02676d0422810ec) Thanks [@SteveGT96](https://github.com/SteveGT96)! - Publishes publicly to npmjs: `publishConfig` is `{ registry: "https://registry.npmjs.org", access: "public" }`, and the README no longer asks for a registry token. A registry that proxies npmjs keeps working.

## 0.3.0

### Minor Changes

- [#20](https://github.com/softistx/nxgt-zod/pull/20) [`2aa1ce6`](https://github.com/softistx/nxgt-zod/commit/2aa1ce6852612272bf672965c95af3598fa920b8) Thanks [@SteveGT96](https://github.com/SteveGT96)! - The package moved from `@nxgt/zod` (npm) to `@softistx/zod` on GitHub Packages, private. Nothing in the API changed: replace `@nxgt/zod` with `@softistx/zod` in your imports and `package.json`, and add the `@softistx` scope to `bunfig.toml` with a token that has `read:packages`. `@nxgt/zod` gets no new version.

## 0.2.0

### Minor Changes

- [#16](https://github.com/softistx/nxgt-zod/pull/16) [`c5e26e3`](https://github.com/softistx/nxgt-zod/commit/c5e26e3e0cbb72dc49aee71211b16b590d13a8a7) Thanks [@SteveGT96](https://github.com/SteveGT96)! - Export `ZOD_JITLESS` (from `@nxgt/zod/csp` and the root), the inline boot snippet that turns Zod's `jitless` mode on for every copy of Zod on a page under a CSP without `'unsafe-eval'`.

## 0.1.3

### Patch Changes

- [#10](https://github.com/softistx/nxgt-zod/pull/10) [`099b311`](https://github.com/softistx/nxgt-zod/commit/099b311f22eae354f4fc1c044a5ab0712ab931d4) Thanks [@SteveGT96](https://github.com/SteveGT96)! - Accept TypeScript 7 as a peer: `typescript` is now `^6.0.3 || ^7.0.0`.

## 0.1.2

### Patch Changes

- [#6](https://github.com/softistx/nxgt-zod/pull/6) [`adcb6a1`](https://github.com/softistx/nxgt-zod/commit/adcb6a1710c7fd6d1879ab146c94d02fa126e99b) Thanks [@SteveGT96](https://github.com/SteveGT96)! - The declaration files now import each other with a `.js` extension, so a project with `moduleResolution: "nodenext"` (or `node16`) sees every export: `import { scalarSchemas } from '@nxgt/zod'` failed there with TS2305.

## 0.1.1

### Patch Changes

- [#4](https://github.com/softistx/nxgt-zod/pull/4) [`dbbf7c0`](https://github.com/softistx/nxgt-zod/commit/dbbf7c0af6e3fdabffd006bd047e11fdf1b90ec1) Thanks [@SteveGT96](https://github.com/SteveGT96)! - The roadmap records 0.1.0 as shipped.

## 0.1.0

### Minor Changes

- [`8259fb8`](https://github.com/softistx/nxgt-zod/commit/8259fb8719d32ec9ea19df5be8d5de1defe6d0ec) - First release: the scalar schemas
