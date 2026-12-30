# @softistx/zod

Shared Zod 4 building blocks for nxgt. First the scalar schemas: 65 formats
(IBAN, UUID, DateTime, IPv4, Long, JSON and more) with the exact rules
`@nxgt/graphql-scalars` applies, so a REST app validates the same way as a
GraphQL API without depending on `graphql`. Later: an error map,
user-friendly messages and i18n; see the [roadmap](docs/roadmap.md).

## Install

Public on npmjs; a registry that proxies npmjs keeps working. It moved from
`@nxgt/zod` (npm), which gets no new version: replace the name in your imports
and `package.json`.

```sh
bun add @softistx/zod zod
```

`zod` (`>=4.6.5 <5`) and `typescript` (`^6.0.3 || ^7.0.0`) are peers. The package is ESM
and its `exports` map needs `moduleResolution` set to `bundler`, or to
`nodenext` / `node16` from 0.1.2, in your `tsconfig.json`; `node`/`node10`
ignore the map.

```jsonc
{ "compilerOptions": { "moduleResolution": "bundler" } }
```

## Quick start

```ts
import { z } from 'zod';
import { dateTimeSchema, ibanSchema, scalarSchemas } from '@softistx/zod';

ibanSchema.parse('FR1420041010050500013M02606'); // fine
ibanSchema.safeParse('FR14 2004 1010 0505 0001 3M02 606').success; // false

// A codec: text on the wire, a Date once decoded.
const at: Date = z.decode(dateTimeSchema, '2024-03-10T12:00:00+02:00');
z.encode(dateTimeSchema, at); // '2024-03-10T10:00:00.000Z'

const User = z.object({ iban: ibanSchema, since: dateTimeSchema });

// Keyed by the exact GraphQL scalar name, for code generators.
scalarSchemas.IBAN === ibanSchema; // true
```

The package has four entry points; the root re-exports the other three:

| Import | Holds |
| --- | --- |
| `@softistx/zod` | everything in the three rows below |
| `@softistx/zod/scalars` | every scalar schema, `scalarSchemas`, `schemas`, `scalarExportNames`, `ScalarName` |
| `@softistx/zod/wire` | `dateTimeWireSchema`, `timestampWireSchema`, `bigIntWireSchema`, `longWireSchema` |
| `@softistx/zod/csp` | `ZOD_JITLESS`, the boot snippet for strict-CSP pages (also in the root) |

## What it exports

- `<name>Schema`, one per format: `ibanSchema`, `dateTimeSchema`,
  `uuidv7Schema`.
- `scalarSchemas`, keyed by the exact GraphQL name (`scalarSchemas.IBAN`), in
  code-unit order, each entry exactly the schema's own type.
- `schemas`, keyed by the export name without `Schema` (`schemas.dateTime`).
- `scalarExportNames`, from each GraphQL name to its export name
  (`scalarExportNames.DateTime` is `'dateTimeSchema'`), for a generator that
  writes `import` lines.
- `ScalarName`, the union of the keys of `scalarSchemas`.
- `<name>Name`, the GraphQL name beside each schema (`ibanName` is `'IBAN'`),
  which is what `scalarSchemas` is built from.

Refusals say `Invalid <format>[: hint]` and never name the value.
Four schemas are codecs: `dateTimeSchema` and `timestampSchema` decode to a
`Date`, `longSchema` and `bigIntSchema` to a `bigint`; use `z.decode` and
`z.encode` for the other direction. Read [the guide](docs/guide/scalars.md)
for the rules they share.

`<codec>WireSchema` checks what its codec checks and keeps the wire value, for
a consumer that passes it on as it came.

## Bundle size

The package declares `sideEffects: false` and each scalar is a module of its
own, so a bundler keeps only the schemas you import, plus Zod.
`scalarSchemas` and `schemas` hold every scalar: importing either one keeps
them all.

## Pages under a strict CSP

A CSP without `'unsafe-eval'` makes Zod's `new Function` attempt a reported
violation on every page. Put `ZOD_JITLESS` in an inline script with the page's
nonce, before any module; every copy of Zod then runs in `jitless` mode. See
[the guide](docs/guide/csp.md).

```tsx
import { ZOD_JITLESS } from '@softistx/zod/csp';

// `nonce` is the per-request value your server also puts in the
// Content-Security-Policy header's `script-src`.
export function Head({ nonce }: { nonce: string }) {
	return (
		<head>
			<script nonce={nonce} dangerouslySetInnerHTML={{ __html: ZOD_JITLESS }} />
			{/* module scripts after */}
		</head>
	);
}
```

## Schemas by category

### Color

[Guide](docs/guide/scalars/color.md). `hexColorCodeSchema`, `hslSchema`, `hslaSchema`, `rgbSchema`, `rgbaSchema`

### Date and time

[Guide](docs/guide/scalars/date-time.md). `dateTimeSchema`, `dateSchema`, `durationSchema`, `localDateTimeSchema`, `localTimeSchema`, `timeZoneSchema`, `timeSchema`, `timestampSchema`, `utcOffsetSchema`

### Encoding

[Guide](docs/guide/scalars/encoding.md). `base64UrlSchema`, `base64Schema`, `hexadecimalSchema`, `jwtSchema`, `sha256Schema`, `sha512Schema`

### Finance

[Guide](docs/guide/scalars/finance.md). `currencySchema`, `ibanSchema`

### Geo

[Guide](docs/guide/scalars/geo.md). `latitudeSchema`, `longitudeSchema`

### Identifier

[Guide](docs/guide/scalars/identifier.md). `cuid2Schema`, `guidSchema`, `isbnSchema`, `ksuidSchema`, `nanoIdSchema`, `objectIdSchema`, `semverSchema`, `ulidSchema`, `uuidSchema`, `uuidv4Schema`, `uuidv7Schema`, `xidSchema`

### Locale

[Guide](docs/guide/scalars/locale.md). `countryCodeSchema`, `localeSchema`

### Network

[Guide](docs/guide/scalars/network.md). `cidrv4Schema`, `cidrv6Schema`, `emailAddressSchema`, `hostnameSchema`, `ipSchema`, `ipv4Schema`, `ipv6Schema`, `macSchema`, `phoneNumberSchema`, `urlSchema`

### Number

[Guide](docs/guide/scalars/number.md). `bigIntSchema`, `longSchema`, `negativeFloatSchema`, `negativeIntSchema`, `nonNegativeFloatSchema`, `nonNegativeIntSchema`, `nonPositiveFloatSchema`, `nonPositiveIntSchema`, `portSchema`, `positiveFloatSchema`, `positiveIntSchema`, `safeIntSchema`

### String

[Guide](docs/guide/scalars/string.md). `emojiSchema`, `nonEmptyStringSchema`

### Value

[Guide](docs/guide/scalars/value.md). `jsonObjectSchema`, `jsonSchema`, `voidSchema`

## More

- [Docs](docs/README.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Roadmap](docs/roadmap.md)

MIT
