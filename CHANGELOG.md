# Changelog

## [2.3.1](https://github.com/abinnovision/actions/compare/publish-oci-source-v2.3.0...publish-oci-source-v2.3.1) (2026-12-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * exchange-github-token bumped to 2.0.0
    * setup-gcp bumped to 2.0.0

## [2.3.0](https://github.com/abinnovision/actions/compare/publish-oci-source-v2.2.0...publish-oci-source-v2.3.0) (2026-11-24)


### Features

* **publish-oci:** use the GitHub Actions layer cache by default ([#756](https://github.com/abinnovision/actions/issues/756)) ([4922067](https://github.com/abinnovision/actions/commit/49220679f57e602f8b6a972741e06221d6517f0d))

## [2.2.0](https://github.com/abinnovision/actions/compare/publish-oci-source-v2.1.1...publish-oci-source-v2.2.0) (2026-11-21)


### Features

* **publish-oci:** derive tool version build args from the mise config ([#748](https://github.com/abinnovision/actions/issues/748)) ([e41505e](https://github.com/abinnovision/actions/commit/e41505e45032447bd4ad1d70c71f1e364a0e3cbb))

## [2.1.1](https://github.com/abinnovision/actions/compare/publish-oci-source-v2.1.0...publish-oci-source-v2.1.1) (2026-11-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * exchange-github-token bumped to 1.4.2

## [2.1.0](https://github.com/abinnovision/actions/compare/publish-oci-source-v2.0.0...publish-oci-source-v2.1.0) (2026-10-17)


### Features

* **publish-oci:** build per-unit multi-platform images ([#715](https://github.com/abinnovision/actions/issues/715)) ([79bdc56](https://github.com/abinnovision/actions/commit/79bdc567859202acd15cb8b5f165e89e1813e037))

## [2.0.0](https://github.com/abinnovision/actions/compare/publish-oci-source-v1.2.0...publish-oci-source-v2.0.0) (2026-10-17)


### ⚠ BREAKING CHANGES

* **publish-oci:** publish release list v2 entries ([#706](https://github.com/abinnovision/actions/issues/706))

### Features

* **publish-oci:** publish release list v2 entries ([#706](https://github.com/abinnovision/actions/issues/706)) ([a623627](https://github.com/abinnovision/actions/commit/a623627c66d9c6975d0b7067e27186713d3056f0))

## [1.2.0](https://github.com/abinnovision/actions/compare/publish-oci-source-v1.1.3...publish-oci-source-v1.2.0) (2026-10-16)


### Features

* **publish-oci:** skip existing images and decide latest and GitOps dispatch by git tags ([#687](https://github.com/abinnovision/actions/issues/687)) ([52603b0](https://github.com/abinnovision/actions/commit/52603b0dc8e44793a73b7bcb2a5a226b8aa4b788))

## [1.1.3](https://github.com/abinnovision/actions/compare/publish-oci-source-v1.1.2...publish-oci-source-v1.1.3) (2026-10-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * match-paths bumped to 1.1.0

## [1.1.2](https://github.com/abinnovision/actions/compare/publish-oci-source-v1.1.1...publish-oci-source-v1.1.2) (2026-10-09)


### Bug Fixes

* align checkout credentials and lane names across stacks ([#631](https://github.com/abinnovision/actions/issues/631)) ([44d7f70](https://github.com/abinnovision/actions/commit/44d7f700ff8177b0f90188cc13524a8f281a1318))

## [1.1.1](https://github.com/abinnovision/actions/compare/publish-oci-source-v1.1.0...publish-oci-source-v1.1.1) (2026-10-07)


### Bug Fixes

* **publish-oci:** run buildx setup in the foreground ([#614](https://github.com/abinnovision/actions/issues/614)) ([a07b691](https://github.com/abinnovision/actions/commit/a07b691e42c10168f16977e54a0af52f34df0160))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * exchange-github-token bumped to 1.4.1

## [1.1.0](https://github.com/abinnovision/actions/compare/publish-oci-source-v1.0.1...publish-oci-source-v1.1.0) (2026-10-04)


### Features

* **publish-oci:** add gitops-routes for per-type GitOps routing ([#607](https://github.com/abinnovision/actions/issues/607)) ([112bf66](https://github.com/abinnovision/actions/commit/112bf66c1a448ab4ec827c65658b8d36438d2bde))
* rename app-monorepo-stack to app-stack and support single-package repos ([#608](https://github.com/abinnovision/actions/issues/608)) ([e1c7fe7](https://github.com/abinnovision/actions/commit/e1c7fe7ba688b01c7fa6cac97a6cbc6264915d5a))

## [1.0.1](https://github.com/abinnovision/actions/compare/publish-oci-source-v1.0.0...publish-oci-source-v1.0.1) (2026-10-03)


### Bug Fixes

* drop unsupported if from wait steps ([#602](https://github.com/abinnovision/actions/issues/602)) ([a651900](https://github.com/abinnovision/actions/commit/a65190075078184a522c65cb92b978070dd42696))
* run network-bound steps in the background ([#601](https://github.com/abinnovision/actions/issues/601)) ([30e4555](https://github.com/abinnovision/actions/commit/30e4555e764fba8ba1e72fd1193adc60e50867f2))

## 1.0.0 (2026-10-03)


### Features

* align stacks and move publishing into publish workflows ([#590](https://github.com/abinnovision/actions/issues/590)) ([6f689c1](https://github.com/abinnovision/actions/commit/6f689c11d6851ac54b9d092f4f7a0a2fc5e3e740))
* pack payloads before the release and select units by pattern ([#591](https://github.com/abinnovision/actions/issues/591)) ([d28702c](https://github.com/abinnovision/actions/commit/d28702cf31afa0a50d544e03654c7a6e9dfe6a64))
