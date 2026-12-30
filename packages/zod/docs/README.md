# @softistx/zod docs

Shared Zod 4 building blocks for nxgt. The [README](../README.md) is the npm
page: install, a quick example and the list of schemas.

- [Schemas](guide/scalars.md): what every schema shares, the records
  (`scalarSchemas`, `schemas`, `scalarExportNames`), codecs and their wire schemas, and how a new schema is added.
- By category: [Color](guide/scalars/color.md), [Date and time](guide/scalars/date-time.md), [Encoding](guide/scalars/encoding.md), [Finance](guide/scalars/finance.md), [Geo](guide/scalars/geo.md), [Identifier](guide/scalars/identifier.md), [Locale](guide/scalars/locale.md), [Network](guide/scalars/network.md), [Number](guide/scalars/number.md), [String](guide/scalars/string.md), [Value](guide/scalars/value.md)
- [Strict CSP](guide/csp.md): `ZOD_JITLESS`, the boot snippet for pages whose CSP
  has no `'unsafe-eval'`.
- [Troubleshooting](troubleshooting.md): one entry for each error, headed by
  its message.
- [Roadmap](roadmap.md): what is next.
