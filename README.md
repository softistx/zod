# zod

Shared Zod 4 building blocks for nxgt, in one Bun workspace.

| Package | |
| --- | --- |
| [`@softistx/zod`](packages/zod) | 65 scalar schemas (IBAN, UUID, DateTime, IP, Long, JSON…), the exact rules `@nxgt/graphql-scalars` applies, for an app that validates without `graphql`. Later: an error map, user-friendly messages and i18n |

Public on npmjs; a registry that proxies npmjs keeps working.
Each package's README is its npm page.

## Claude Code plugin

[`plugins/zod`](plugins/zod) holds the `use-zod` skill and the
`zod-upgrade-assistant` agent, listed in the
[softistx/plugins](https://github.com/softistx/plugins) marketplace
(`claude plugin install zod@softistx`). Its package index is generated: run
`bun run plugins:index` after changing the package's manifest or `docs/`.

## Development

Bun 1.4.5.

```sh
bun install
bun run build        # first: exports point at dist/
bun run typecheck
bun run test
bun run verify:artifacts
bun run check        # Biome
```

See [AGENTS.md](AGENTS.md) for the layout, the release flow and the
duplications that are deliberate.
