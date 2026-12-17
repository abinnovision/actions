# run-tallyrelease

(Beta) Installs and runs the tallyrelease CLI. The repository needs a tallyrelease.yaml.

This action is in beta. It installs `@tallyrelease/cli` with npm at runtime, so a CLI update needs
no new release of the action. By default it installs the latest CLI release within
`>=0.8.0 <1.0.0`, the versions this action supports. To pin or roll back, set `version` to an exact
version, a range or a dist-tag. The resolved version is cached. `npm` must be on `PATH`; jobs that
run in a `container:` need npm in the image.

`affected`, `plan`, `run` and `version` need the full history (`fetch-depth: 0`, optionally with
`filter: blob:none`). `affected` and `plan` on push and schedule also need the `actions: read`
permission to find the last successful run as the base. A scheduled run builds on the last
successful scheduled run.

Scheduled runs use the `nightly` channel when the branch rule sets `channels.nightly`. To select a
channel explicitly, pass `--channel build` or `--channel nightly` in `args`, or set
`TALLYRELEASE_CHANNEL` in the step's `env`.

`args` is split on whitespace. When it has several lines, every non-empty line is one argument, so
values may contain spaces.

`affected`, `plan` and `run` always write their JSON document: unless `args` has `--out`,
the action adds `--out $RUNNER_TEMP/tallyrelease-<command>.json`. The `result` output holds the
document and `result-file` its path, also when the command fails after writing it.
Other commands set neither. The documents follow the published schemas
[`affected.schema.json`](https://cdn.jsdelivr.net/npm/@tallyrelease/cli@0/dist/affected.schema.json) and
[`plan.schema.json`](https://cdn.jsdelivr.net/npm/@tallyrelease/cli@0/dist/plan.schema.json).

```yaml
jobs:
  affected:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      actions: read
    outputs:
      units: ${{ toJSON(fromJSON(steps.tr.outputs.result).units) }}
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 0
          filter: blob:none
      - id: tr
        uses: abinnovision/actions@run-tallyrelease-v0 # x-release-please-major
        with:
          args: affected

  build:
    needs: affected
    if: needs.affected.outputs.units != '[]'
    strategy:
      matrix:
        unit: ${{ fromJSON(needs.affected.outputs.units) }}
    runs-on: ubuntu-latest
    steps:
      - run: echo "build ${{ matrix.unit.id }} from ${{ matrix.unit.path }}"
```

`run --dry-run` computes the release PRs, tags and forge releases a release would create without
changing the repository or the forge. It reads release PRs, tags, merged pull requests and the last successful run through
`token`, which needs read access to `contents`, `issues`, `pull_requests` and `actions`:

```yaml
- uses: actions/checkout@v6
  with:
    fetch-depth: 0
    filter: blob:none
- uses: abinnovision/actions@run-tallyrelease-v0 # x-release-please-major
  with:
    args: |
      run
      --branch
      main
      --dry-run
      --summary
```

`run --github-output` is the release entry point: it tags merged release PRs, creates the forge
releases, updates the release PRs and sets the `plan` and `releases` outputs. The token needs
`contents: write`, `pull-requests: write`, `issues: read` and `actions: read`. Tags and PRs created
with `github.token` trigger no workflows, so pass an app token when release PRs need checks:

```yaml
- uses: actions/checkout@v6
  with:
    fetch-depth: 0
    persist-credentials: false
- id: tr
  uses: abinnovision/actions@run-tallyrelease-v0 # x-release-please-major
  with:
    token: ${{ steps.app-token.outputs.token }}
    args: |
      run
      --branch
      main
      --github-output
      --summary
- run: echo "$RELEASES" | jq .
  env:
    RELEASES: ${{ steps.tr.outputs.releases }}
```

Each `releases` entry has the fields `id`, `path`, `kind`, `version`, `channel`, `tag`, `releaseTag`,
`releaseSha`, `catchUp`, `forge`, `latest`, `changes`, `tags`, `group`, `line` and `buildNumber`, as
described by
[`releases.schema.json`](https://cdn.jsdelivr.net/npm/@tallyrelease/cli@0/dist/releases.schema.json).
`kind` is `prerelease` for build, nightly and cut prereleases, with `channel` naming the channel.
`buildNumber` is null unless the unit configures `buildNumber`.
`releaseTag` is the tag of the forge release. It differs from `tag` for members of a group that sets
`releaseTag`, which share one GitHub release.
`changes` lists the unit's own changes and those of the units the release was propagated from, each
with `via` set to the owning unit. Within a major, entries only gain fields, so ignore unknown ones.

A step output is limited to about 1 MB, and `releases` can be large because of `changes`. A list
that large does not fit an environment variable (128 KiB on Linux), so `releases-file` holds the
same JSON as a file; app-stack reads it. For other large documents read `result-file` instead, or
upload it with `actions/upload-artifact`.

`plan`, `releases`, `releases-file` and the keys of `affected --github-output` (`affected`,
`affected-paths`, `all`, `base`, `base-source`) are the `--github-output` outputs this action
declares. The action re-emits every key the CLI writes, but only the declared ones are part of its
contract.

## Usage

[//]: # "x-release-please-start-major"

```yaml
jobs:
  <job>:
    steps:
      - uses: abinnovision/actions@run-tallyrelease-v0
        with:
          args: ${{ <args> }}
```

[//]: # "x-release-please-end"

## Latest versions

This action can be used with different version ranges. The following ranges are available:

- `abinnovision/actions@run-tallyrelease-v0`: Targeting major version <!-- x-release-please-major -->
- `abinnovision/actions@run-tallyrelease-v0.9.0`: Targeting a patch version <!-- x-release-please-version -->

## Inputs

| Input     | Description                                                                                                                                                                                                                     | Required | Default               |
| :-------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------- | :-------------------- |
| `version` | Version of `@tallyrelease/cli` to install: an exact version, a range or a dist-tag. The default covers every CLI release this action supports. The resolved version is cached. Needs `npm` on `PATH`.                           | No       | `>=0.8.0 <1.0.0`      |
| `args`    | CLI arguments, for example `affected --github-output`. Split on whitespace, or one argument per line when the value has several lines. Global flags such as `--cwd` and `--config` go here too.                                 | Yes      |                       |
| `token`   | Token exposed to the CLI as `GITHUB_TOKEN`, used to look up the last successful workflow run, and by `run` for release PRs and tags. `run` needs `contents: write`, `pull-requests: write`, `issues: read` and `actions: read`. | No       | `${{ github.token }}` |

## Outputs

| Output           | Description                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `result`         | The JSON document of `affected`, `plan` or `run`, as written by `--out`. Not set for other commands.                                                                                                                                                                                                                                                                                                                                        |
| `result-file`    | Path of the JSON document of `affected`, `plan` or `run`. `--out` is added under `RUNNER_TEMP` unless given. Not set for other commands.                                                                                                                                                                                                                                                                                                    |
| `plan`           | Path of the plan document. Written by `plan --github-output` and `run --github-output`.                                                                                                                                                                                                                                                                                                                                                     |
| `releases`       | Compact JSON array of the releases and prereleases to publish. Written by `run --github-output`. Each entry has `id`, `path`, `kind`, `version`, `channel`, `tag`, `releaseTag`, `releaseSha`, `catchUp`, `forge`, `latest`, `changes`, `tags`, `group`, `line` and `buildNumber`; entries only gain fields within a major. `changes` includes the changes of the units the release was propagated from (`via`), so the array can be large. |
| `releases-file`  | Path of a file holding the `releases` JSON of `run --github-output`, for lists too large for an environment variable.                                                                                                                                                                                                                                                                                                                       |
| `affected`       | Compact JSON array of `{id, path, plugin, reason, released, tags}`. Written by `affected --github-output`.                                                                                                                                                                                                                                                                                                                                  |
| `affected-paths` | One path per line. Written by `affected --github-output`.                                                                                                                                                                                                                                                                                                                                                                                   |
| `all`            | `true` when every unit is built. Written by `affected --github-output`.                                                                                                                                                                                                                                                                                                                                                                     |
| `base`           | Build base sha, empty when there is none. Written by `affected --github-output`.                                                                                                                                                                                                                                                                                                                                                            |
| `base-source`    | Where the build base came from. Written by `affected --github-output`.                                                                                                                                                                                                                                                                                                                                                                      |
| `cli-version`    | Version of the installed `@tallyrelease/cli`.                                                                                                                                                                                                                                                                                                                                                                                               |
