# Changelog

## [2.1.1](https://github.com/abinnovision/actions/compare/iac-stack-source-v2.1.0...iac-stack-source-v2.1.1) (2026-12-28)


### Bug Fixes

* **iac-stack:** install a fixed oidc-token-cli version ([#811](https://github.com/abinnovision/actions/issues/811)) ([a5886d6](https://github.com/abinnovision/actions/commit/a5886d6a61b174aa2e4c50c24135bdcf235fded4))

## [2.1.0](https://github.com/abinnovision/actions/compare/iac-stack-source-v2.0.2...iac-stack-source-v2.1.0) (2026-12-28)


### Features

* **iac-stack:** plan a given commit from the default branch ([#810](https://github.com/abinnovision/actions/issues/810)) ([e9f0d51](https://github.com/abinnovision/actions/commit/e9f0d51790cf7da5db0252167365620a4351f6e1))
* **iac-stack:** run plan jobs in an optional plan-environment [ABIS-84] ([#803](https://github.com/abinnovision/actions/issues/803)) ([c394b14](https://github.com/abinnovision/actions/commit/c394b1429c92ec5f3df1b29bf65c10e991ddc1fe))

## [2.0.2](https://github.com/abinnovision/actions/compare/iac-stack-source-v2.0.1...iac-stack-source-v2.0.2) (2026-12-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * exchange-github-token bumped to 2.0.0
    * setup-gcp bumped to 2.0.0
    * setup-tools bumped to 2.2.0

## [2.0.1](https://github.com/abinnovision/actions/compare/iac-stack-source-v2.0.0...iac-stack-source-v2.0.1) (2026-12-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * run-tallyrelease bumped to 0.9.0

## [2.0.0](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.5.0...iac-stack-source-v2.0.0) (2026-12-06)


### ⚠ BREAKING CHANGES

* **iac-stack:** plan and apply only affected roots ([#764](https://github.com/abinnovision/actions/issues/764))

### Features

* **iac-stack:** plan and apply only affected roots ([#764](https://github.com/abinnovision/actions/issues/764)) ([65399cc](https://github.com/abinnovision/actions/commit/65399ccf8d5e5e52a54f0f54d5771e146f6ba195))

## [1.5.0](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.4.0...iac-stack-source-v1.5.0) (2026-11-21)


### Features

* **setup-tools:** support mise config files without .tool-versions ([#747](https://github.com/abinnovision/actions/issues/747)) ([852794f](https://github.com/abinnovision/actions/commit/852794f9fc19c3d1146834b648e5173d11bb4f74))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * setup-tools bumped to 2.1.0

## [1.4.0](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.3.3...iac-stack-source-v1.4.0) (2026-11-19)


### Features

* **iac-stack:** plan only affected roots on pull requests ([#743](https://github.com/abinnovision/actions/issues/743)) ([45668e5](https://github.com/abinnovision/actions/commit/45668e54c800c9d698231187add5308ee33ff4e0))


### Bug Fixes

* **iac-stack:** find affected roots with the tallyrelease terraform plugin ([#746](https://github.com/abinnovision/actions/issues/746)) ([7256621](https://github.com/abinnovision/actions/commit/72566214d0f8be289f7df948377a6aa1a18d5ad2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * exchange-github-token bumped to 1.4.2
    * run-tallyrelease bumped to 0.8.1

## [1.3.3](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.3.2...iac-stack-source-v1.3.3) (2026-10-16)


### Bug Fixes

* **iac-stack:** keep plan job green when the plan comment cannot be rendered ([#700](https://github.com/abinnovision/actions/issues/700)) ([06fb123](https://github.com/abinnovision/actions/commit/06fb12320981a8ab585c30687dfbf7f1109981f9))

## [1.3.2](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.3.1...iac-stack-source-v1.3.2) (2026-10-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * setup-tools bumped to 2.0.0

## [1.3.1](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.3.0...iac-stack-source-v1.3.1) (2026-10-13)


### Bug Fixes

* **iac-stack:** iterate roots without word splitting ([#658](https://github.com/abinnovision/actions/issues/658)) ([ae2ec3d](https://github.com/abinnovision/actions/commit/ae2ec3d94d01a3caccb6ec9793e5e1fc6e9fe536))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * setup-tools bumped to 1.2.1

## [1.3.0](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.2.0...iac-stack-source-v1.3.0) (2026-10-13)


### Features

* **iac-stack:** resolve roots and state prefixes with shared actions ([#652](https://github.com/abinnovision/actions/issues/652)) ([f49f29f](https://github.com/abinnovision/actions/commit/f49f29f7a5e76ccbdfb8b7947002ab3b3b77208c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * evaluate-event bumped to 1.1.0
    * match-paths bumped to 1.1.0

## [1.2.0](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.1.0...iac-stack-source-v1.2.0) (2026-10-13)


### Features

* **iac-stack:** run several roots from one call ([#646](https://github.com/abinnovision/actions/issues/646)) ([81936f1](https://github.com/abinnovision/actions/commit/81936f1b3124451a6d12aaae64afefd57511b846))
* **iac-stack:** run tofu test with enable-tests ([#638](https://github.com/abinnovision/actions/issues/638)) ([acc62a1](https://github.com/abinnovision/actions/commit/acc62a1e7b8d94e81fd72b6894cad6c3bebd5fd8))

## [1.1.0](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.0.1...iac-stack-source-v1.1.0) (2026-10-09)


### Features

* **iac-stack:** plan and apply multiple root modules ([#629](https://github.com/abinnovision/actions/issues/629)) ([17e607a](https://github.com/abinnovision/actions/commit/17e607a2d8cacfdbae73b217d89cc5c622296530))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * setup-tools bumped to 1.2.0

## [1.0.1](https://github.com/abinnovision/actions/compare/iac-stack-source-v1.0.0...iac-stack-source-v1.0.1) (2026-10-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * exchange-github-token bumped to 1.4.1

## 1.0.0 (2026-10-03)


### Features

* align stacks and move publishing into publish workflows ([#590](https://github.com/abinnovision/actions/issues/590)) ([6f689c1](https://github.com/abinnovision/actions/commit/6f689c11d6851ac54b9d092f4f7a0a2fc5e3e740))
* **iac-stack:** use terraform-plan-comment for plan comments ([#596](https://github.com/abinnovision/actions/issues/596)) ([7c17153](https://github.com/abinnovision/actions/commit/7c17153c2df38b232910a1a697511f116c6e8c37))
