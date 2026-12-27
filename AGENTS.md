# abinnovision/actions - Development Guide

GitHub Actions and reusable workflows used by every abi repository's CI. A broken release here breaks CI everywhere, so
keep changes small and check them before merging.

## Linear

Issues for this repository live in the Linear team **abi software** (`ABIS`). Reference the issue in the PR title, for
example `feat(setup-tools): add a cache [ABIS-123]`.

## Skills first

Work in this repository follows the abi group skills from [abinnovision/skills](https://github.com/abinnovision/skills).
When a request matches a row below, your first tool call is that skill.

| When the user asks to ...                                                  | First call                       |
| -------------------------------------------------------------------------- | -------------------------------- |
| plan or split work, create or rewrite a Linear issue                       | `abi:abi-workflow-linear`        |
| commit, open or update a PR, write a PR description                        | `abi:abi-workflow-pull-requests` |
| add a package or dependency, change scripts, build config or `.yarnrc.yml` | `abi:abi-conventions-repo`       |
| change an action, a workflow or CI                                         | `abi:abi-infra`                  |
| record why a decision was made                                             | `abi:abi-workflow-adr`           |

## Project structure

Yarn 4 monorepo with Turbo. Package names are the directory names, except `packages/*`:

- `actions/*` - GitHub Actions, published as `<name>-v<version>` tags
- `workflows/*` - Reusable workflows, published the same way
- `packages/action-tool-installer` (`@internal/action-tool-installer`) - Shared code for the tool installer actions
- `scripts/` - README generation and CI checks for action references

The README of each action and workflow is generated from its `README.md.hbs`. Edit the template, then run
`yarn readme:generate`. The pre-commit hook does this too.

## Common commands

```bash
mise run setup-dev  # Install dependencies and the git hooks
yarn fix            # Fix formatting, linting and package.json order
yarn check          # Check formatting, linting and package.json order
yarn build          # Build all actions
yarn test-unit      # Run all unit tests
```

Git hooks run through hk (`.config/hk.pkl`). When a hook fails, fix the cause; never skip it.
