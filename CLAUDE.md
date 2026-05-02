# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

## Commands

- `pnpm build` — bundle the library into `dist/index.js` and emit declarations
- `pnpm typecheck` — run TypeScript type checking
- `pnpm test` — run the Vitest suite
- `pnpm format:check` — verify formatting with Biome
- `pnpm check` — run lint, format verification, type checking, and tests

## Communication

- Keep responses short and concrete.
- When referencing code, include file paths.
- Prefer the smallest targeted change over broad refactors.
- Do not create new files unless they are necessary for the task.
- When work is complete, report the exact verification command that was run.

## Template expectations

- This repository is a single-package TypeScript library template.
- Keep the default structure small unless the user asks for more.
- Treat `src/index.ts` as the default public API entrypoint.
- Update `README.md` whenever user-facing library setup or usage changes.

## Verification

- Run the narrowest relevant verification command first.
- Use `pnpm test -- tests/index.test.ts` for entrypoint behavior covered by the sample test.
- Use `pnpm typecheck` for cross-cutting TypeScript-only changes.
- Use `pnpm check` for release-impacting or multi-file changes.

## Release metadata

- User-facing template behavior changes should include a changeset when this repository is being used as a real package.
- Internal-only docs, tests, and refactors do not need a changeset.
