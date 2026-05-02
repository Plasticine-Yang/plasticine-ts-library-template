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

The template also includes GitHub Actions workflows for release publishing:

- `.github/workflows/release.yml` publishes `latest` after a merged pull request to `main` or a manual dispatch
- `.github/workflows/preview-release.yml` publishes a preview package for a manually provided ref

Before publishing, make sure you:

1. Replace the placeholder package metadata.
2. Set `private` to `false` in `package.json`.
3. Add the repository secrets required by the workflows: `NPM_TOKEN`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, and `SMTP_FROM`.
4. Keep release-related scripts in `package.json` and `scripts/` aligned if you customize the workflow behavior.

A typical first-time setup looks like this:

1. Update `name`, `description`, and repository metadata in `package.json`.
2. Publish once from your machine or CI to confirm npm access for the package name.
3. Add the workflow secrets in GitHub Actions.
4. Merge a pull request with a consumed changeset to trigger `release.yml`.

Use `preview-release.yml` when you want to publish a branch or commit under a preview dist-tag without merging it to `main` yet.

## Claude Code

This template keeps Claude-specific content minimal. The repository guidance lives in `CLAUDE.md` so project-specific workflows can evolve there over time.
