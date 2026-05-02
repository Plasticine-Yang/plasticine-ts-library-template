# plasticine-ts-library-template

A minimal pnpm-based template for building and publishing a TypeScript library.

## What this template includes

- ESM library build with `rolldown`
- Type declarations with `tsc`
- Test setup with `vitest`
- Formatting and linting with `biome`
- Changesets for release notes and versioning
- Minimal `CLAUDE.md` guidance for Claude Code collaboration

## Quick start

Use this repository as a GitHub template, then update these placeholders:

- package name in `package.json`
- package description in `package.json`
- exported API in `src/index.ts`
- README usage examples
- repository metadata when you connect a remote

Install dependencies:

```bash
pnpm install
```

Run the quality checks:

```bash
pnpm check
```

Build the library:

```bash
pnpm build
```

## Project structure

```text
src/index.ts          Library entrypoint
tests/index.test.ts   Example test
CLAUDE.md             Claude Code repo guidance
```

## Package behavior

This template ships an ESM entrypoint and generated TypeScript declarations from `dist/`.

If you need CommonJS output, browser bundles, or multiple exports, update `package.json`, `rolldown.config.ts`, and the build scripts together.

## Releasing

Create a changeset for user-facing changes:

```bash
pnpm changeset
```

Version packages from changesets:

```bash
pnpm changeset:version
```

Before publishing, make sure you:

1. Replace the placeholder package metadata.
2. Set `private` to `false` in `package.json`.
3. Add your npm publish configuration if needed.

## Claude Code

This template keeps Claude-specific content minimal. The repository guidance lives in `CLAUDE.md` so project-specific workflows can evolve there over time.
