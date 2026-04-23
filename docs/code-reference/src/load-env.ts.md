<!-- generated: blob 4577ff89726c5abdd3eebf0794c397f266954388 -->
<!-- summary: Load `.env` then `.env.<NODE_ENV>` from the package root (not cwd). -->
# `load-env.ts`

**Path:** [`src/load-env.ts`](../../../src/load-env.ts) · **Language:** TypeScript · **Lines:** 30 · **Kind:** Module

Load `.env` then `.env.<NODE_ENV>` from the package root (not cwd).

> Load `.env` then `.env.<NODE_ENV>` from the package root (not cwd). Second file overrides the first so `.env.development` wins on duplicates.

## Functions

| Function | Notes |
|---|---|
| `loadAppEnv()` | exported |

## Exports

- `loadAppEnv` (function)

## Dependencies

**Internal:** [`./env-paths`](env-paths.ts.md)

**External:** `dotenv`, `fs`, `path`
