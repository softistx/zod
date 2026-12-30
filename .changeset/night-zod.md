---
"@softistx/zod": minor
---

- A bundle now keeps only the scalars it imports: the package declares `sideEffects: false` and builds each scalar as its own module (#13).
- New `scalarExportNames`, from each GraphQL scalar name to its export name (#14).
- New `dateTimeWireSchema`, `timestampWireSchema`, `bigIntWireSchema` and `longWireSchema`, also on `@softistx/zod/wire`: the codecs' checks, the wire value kept (#12).
