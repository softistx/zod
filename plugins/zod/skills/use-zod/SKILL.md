---
name: use-zod
description: >-
  Validate with @softistx/zod in an application: the 65 scalar schemas (IBAN,
  UUID, DateTime, IP, Long, JSON and more) with the rules the graphql scalars
  apply, their codecs and wire schemas, and ZOD_JITLESS for pages under a
  strict CSP. This is the index: the package ships the detail. Use when an app
  depends on @softistx/zod; when it validates a format a scalar covers, needs
  a date or a bigint over JSON, or reports a CSP violation from Zod; or when
  moving from @nxgt/zod.
---

# Use @softistx/zod

This skill is the index. The detail ships inside the package, matching the
installed version:

- `node_modules/@softistx/zod/README.md`: entry points and every schema name;
- `node_modules/@softistx/zod/docs/README.md`: the guides;
- `node_modules/@softistx/zod/docs/troubleshooting.md`: one entry per error
  message;
- `node_modules/@softistx/zod/docs/roadmap.md`: what is not there yet.

[references/packages.md](references/packages.md) lists its entry points, peers
and pages.

## Pick by need

Do not write a format of your own before checking the schema list in the
README.

| Need | Use | Read |
| --- | --- | --- |
| validate a known format | `<name>Schema` (`ibanSchema`, `uuidv7Schema`) from `@softistx/zod` | `docs/guide/scalars.md`, `docs/guide/scalars/<category>.md` |
| a value decoded from text | the codecs `dateTimeSchema`, `timestampSchema`, `longSchema`, `bigIntSchema`, with `z.decode` and `z.encode` | `docs/guide/scalars.md` |
| the same checks, keeping the string or number | `dateTimeWireSchema`, `timestampWireSchema`, `longWireSchema`, `bigIntWireSchema` from `@softistx/zod/wire` | `README.md` |
| schemas by GraphQL scalar name (a generator) | `scalarSchemas`, `scalarExportNames`, `ScalarName` from `@softistx/zod/scalars` | `README.md` |
| no CSP violation from Zod | `ZOD_JITLESS` from `@softistx/zod/csp`, in an inline script with the page's nonce, before any module | `docs/guide/csp.md` |

## Traps

- `zod` 4.6.5 or later and `typescript` 6.0.3 or later (or 7) are peers;
  `moduleResolution` must be `bundler`, `nodenext` or `node16`.
- Import schemas by name: `scalarSchemas` and `schemas` keep every scalar in
  the bundle.
- `dateTimeSchema.parse` returns a `Date`, not the string.
- `@nxgt/zod` gets no new version: replace the name in imports and
  `package.json`.

## Upgrading

Use the `zod-upgrade-assistant` agent: it reads the versions, the CHANGELOG
entries in between and applies what concerns the app.
