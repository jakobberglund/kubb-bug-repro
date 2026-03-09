# Reproduction env for Kubb-related bug

This reproduces this issue: https://github.com/kubb-labs/kubb/issues/2654

## Steps

- Run `pnpm i` from the root to install all dependencies
- Run `pnpm generate:api` from the root
- Files will be generated in `packages/api/api-figma/src/lib/generated`
- The generated types will be empty interfaces

## About this reproduction

- This env uses the exact same stack as our internal frontend monorepo.
- All packages except the figma api package have been removed, and all domain specific internals as well.
- All dependencies have been kept in `pnpm-workspace.yaml` (in case the issue is some kind of transitive dependency shenanigans)
