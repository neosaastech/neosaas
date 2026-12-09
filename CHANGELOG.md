## [1.32.1](https://github.com/neosaastech/Neosaas-app/compare/v1.32.0...v1.32.1) (2026-12-09)

### Bug Fixes

* **seo:** icône du site explorable, URL du site réelle, plus de neosaas.com par défaut ([8796169](https://github.com/neosaastech/Neosaas-app/commit/87961692508ea1c57bc8d4079fc24764820565e8))

## [1.32.0](https://github.com/neosaastech/Neosaas-app/compare/v1.31.1...v1.32.0) (2026-11-17)

### Features

* **notifications:** point d'extension des sources de notification du produit ([dd691a4](https://github.com/neosaastech/Neosaas-app/commit/dd691a407cbdc7b177e17df5d8eca5d5719013d3))

## [1.31.1](https://github.com/neosaastech/Neosaas-app/compare/v1.31.0...v1.31.1) (2026-11-17)

### Bug Fixes

* **notifications:** ne plus annoncer en toast une notification ancienne qui entre dans la liste ([3a3c9da](https://github.com/neosaastech/Neosaas-app/commit/3a3c9dafe2c3c99ddd8ddb102cccfe43a3f09cbf))

## [1.31.0](https://github.com/neosaastech/Neosaas-app/compare/v1.30.0...v1.31.0) (2026-11-17)

### Features

* **notifications:** une notification qui arrive s'affiche aussi en toast, types par registre ([8277d11](https://github.com/neosaastech/Neosaas-app/commit/8277d11065d7c23d58c28ac80842714aca8f4103))
* **notifications:** useConfirm() commun en francais a la place des 18 confirm() natifs ([4bdb02a](https://github.com/neosaastech/Neosaas-app/commit/4bdb02a08eec2c43b7ba1b174bd168933df92675))

### Bug Fixes

* **notifications:** un seul toast (sonner via notify), les ecrans useToast() n'etaient jamais affiches ([629175d](https://github.com/neosaastech/Neosaas-app/commit/629175d4abfc87bde50e590a0d9ff0f533948756))

## [1.30.0](https://github.com/neosaastech/Neosaas-app/compare/v1.29.2...v1.30.0) (2026-10-27)

### Features

* **db:** point d'extension schema.custom.ts pour les derives ([#104](https://github.com/neosaastech/Neosaas-app/issues/104)) ([123de68](https://github.com/neosaastech/Neosaas-app/commit/123de685e90b94855425504ab53e1f30abb67cc3))
* **oauth:** document storage connectors (Google Drive, Dropbox, SharePoint) ([b256f7d](https://github.com/neosaastech/Neosaas-app/commit/b256f7ded8fe48da71c1d2cc8f2833d67017acea))

### Bug Fixes

* **admin:** un super admin peut ouvrir sa propre fiche pour changer son entreprise (role verrouille) ([1160ca7](https://github.com/neosaastech/Neosaas-app/commit/1160ca71de8e99b673f80d86005f3a583132bb49))
* **comptes:** un membre ne peut plus se retirer lui-meme ni retirer le dernier membre ; retraits journalises ; fiche admin rouverte ([f75b7cb](https://github.com/neosaastech/Neosaas-app/commit/f75b7cbc72d37cc2ed018352abc83735f22cb306))
* **equipe:** la liste des membres n'affiche plus les invitations deja acceptees en doublon du compte ([7767c5f](https://github.com/neosaastech/Neosaas-app/commit/7767c5fa33068adf4fc77195894eaaa2553cb553))
* **lint:** CI de nouveau verte -- 67 guillemets JSX echappes, hook conditionnel, props en double, variable module, setState dans useMemo, fonctions impures au rendu ; regles du React Compiler (non active) en avertissement ([1c221a3](https://github.com/neosaastech/Neosaas-app/commit/1c221a3de939c36b90438caf29fd281e84c63cbf))
* **mcp:** rôle writer requis pour publish_change_set/apply_pilot_actions ([56f8d85](https://github.com/neosaastech/Neosaas-app/commit/56f8d853b8f76ade327f4f6f71d33d571b6ec953))
* **oauth:** SharePoint tenant fallback should be organizations, not common ([4838963](https://github.com/neosaastech/Neosaas-app/commit/483896382b83d3339f13e00d7257aa190c44a94e))
* **security:** next 16.0.7 -> 16.3.6 (CVE-2026-75604, NEO-954) ([b26f66c](https://github.com/neosaastech/Neosaas-app/commit/b26f66cbb34a0e3b1f9aea591e20bd24aad13d56))

## [1.29.2](https://github.com/neosaastech/Neosaas-app/compare/v1.29.1...v1.29.2) (2026-08-25)

### Bug Fixes

* **update:** reconcile pr_opened jobs with real PR state on every GET ([6b2d87e](https://github.com/neosaastech/Neosaas-app/commit/6b2d87e670edf9c9ad91a17304e5930151ee2f19))

## [1.29.1](https://github.com/neosaastech/Neosaas-app/compare/v1.29.0...v1.29.1) (2026-08-25)

### Bug Fixes

* **update:** stop reporting deploy success when only a review PR opened ([1488dbc](https://github.com/neosaastech/Neosaas-app/commit/1488dbcab3845e28083aedc4d53a0af2d5a51107))

## [1.29.0](https://github.com/neosaastech/Neosaas-app/compare/v1.28.2...v1.29.0) (2026-08-25)

### Features

* admin-configurable site name style (plain / two-tone / custom HTML) ([aaaeff1](https://github.com/neosaastech/Neosaas-app/commit/aaaeff1ec77dcbcb3a4714ddf450eebf17300e4b))

### Bug Fixes

* error pages hardcoded site name/year, close error.tsx context gap ([f67edf3](https://github.com/neosaastech/Neosaas-app/commit/f67edf34674b8b7c19e1f36a7e01b33def00a0db))

## [1.28.2](https://github.com/neosaastech/Neosaas-app/compare/v1.28.1...v1.28.2) (2026-08-22)

### Bug Fixes

* **ui:** chat widget button no longer overlaps back-to-top ([66057b7](https://github.com/neosaastech/Neosaas-app/commit/66057b744b67b521ab12700ff6194b70e09d6557))

## [1.28.1](https://github.com/neosaastech/Neosaas-app/compare/v1.28.0...v1.28.1) (2026-08-22)

### Bug Fixes

* **notifications:** system-update messages were silently hidden ([6645497](https://github.com/neosaastech/Neosaas-app/commit/6645497075a1d2fe3ead986ad7f3736176e20aef))

## [1.28.0](https://github.com/neosaastech/Neosaas-app/compare/v1.27.0...v1.28.0) (2026-08-22)

### Features

* **system-update:** real completion tracking, header icon, notifications ([ebf1c4c](https://github.com/neosaastech/Neosaas-app/commit/ebf1c4cf25d9dc936dff9e7270930032ba942dca))

## [1.27.0](https://github.com/neosaastech/Neosaas-app/compare/v1.26.7...v1.27.0) (2026-08-22)

### Features

* **admin-api:** autosave service config, fix Google OAuth save ([fd26b0d](https://github.com/neosaastech/Neosaas-app/commit/fd26b0d96eee5939e0ca36ef65db907c2c4a2b5b))

## [1.26.7](https://github.com/neosaastech/Neosaas-app/compare/v1.26.6...v1.26.7) (2026-08-22)

### Bug Fixes

* **admin-api:** translate remaining French category labels ([fe7d396](https://github.com/neosaastech/Neosaas-app/commit/fe7d396464cbf7fc5ebb3ed3f6ea89a0d773788f))
* **db:** widen user_api_keys.key_prefix to varchar(20) ([c95df20](https://github.com/neosaastech/Neosaas-app/commit/c95df207de498052e32885d741993351c4dc6552))

## [1.26.6](https://github.com/neosaastech/Neosaas-app/compare/v1.26.5...v1.26.6) (2026-08-22)

### Bug Fixes

* **admin-api:** searchable service picker, fix icon sizing ([812c16e](https://github.com/neosaastech/Neosaas-app/commit/812c16e12c893aa3ade91b4d0f1cf2793792b667))

## [1.26.5](https://github.com/neosaastech/Neosaas-app/compare/v1.26.4...v1.26.5) (2026-08-22)

### Bug Fixes

* **admin-api:** translate remaining French strings to English ([3da8777](https://github.com/neosaastech/Neosaas-app/commit/3da8777c432c64e89fa303280165bf6fe7fc1aba))

## [1.26.4](https://github.com/neosaastech/Neosaas-app/compare/v1.26.3...v1.26.4) (2026-08-22)

### Bug Fixes

* **auth:** never widen session cookie to shared platform domain ([48bc9d1](https://github.com/neosaastech/Neosaas-app/commit/48bc9d1c478b47ba80ac4ce55628173beab4c716))

## [1.26.3](https://github.com/neosaastech/Neosaas-app/compare/v1.26.2...v1.26.3) (2026-08-22)

### Bug Fixes

* **admin-api:** sticky sheet footer, full-width selector, Simple Icons ([#100](https://github.com/neosaastech/Neosaas-app/issues/100)) ([a231a3f](https://github.com/neosaastech/Neosaas-app/commit/a231a3f2a8101174b4a2d7ae3be288212dad30cb))

## [1.26.2](https://github.com/neosaastech/Neosaas-app/compare/v1.26.1...v1.26.2) (2026-08-22)

### Bug Fixes

* **admin-api:** load saved GitHub API token on page mount ([12956da](https://github.com/neosaastech/Neosaas-app/commit/12956da2ad32ac960e44671625024f0a7797e532))
* **admin-api:** load saved GitHub API token on page mount ([ec98a9d](https://github.com/neosaastech/Neosaas-app/commit/ec98a9d29d50728185063910e49748d470ab2fd2))

## [1.26.1](https://github.com/neosaastech/Neosaas-app/compare/v1.26.0...v1.26.1) (2026-08-13)

### Bug Fixes

* **admin:** apply-update always dispatched against main, never the actual environment ([bbd2bfb](https://github.com/neosaastech/Neosaas-app/commit/bbd2bfb47882f39558cb6c8dba977a959d3e9867))

## [1.26.0](https://github.com/neosaastech/Neosaas-app/compare/v1.25.0...v1.26.0) (2026-08-13)

### Features

* **seo:** add schema.org structured data (JSON-LD) ([8023fa6](https://github.com/neosaastech/Neosaas-app/commit/8023fa699be10936e4c08c4120cf83eb3677e5c1))

## [1.25.0](https://github.com/neosaastech/Neosaas-app/compare/v1.24.0...v1.25.0) (2026-08-13)

### Features

* **blog:** resolve real translated article on language switch ([a5f8ee8](https://github.com/neosaastech/Neosaas-app/commit/a5f8ee86a119fcfc927a3ee05e0777838e1bbccb))

## [1.24.0](https://github.com/neosaastech/Neosaas-app/compare/v1.23.0...v1.24.0) (2026-08-13)

### Features

* author-list block (directory grid of active authors) ([8b80456](https://github.com/neosaastech/Neosaas-app/commit/8b8045602e9c2c85e6d98796418593d7335c1c06)), closes [94/#95](https://github.com/94/Neosaas-app/issues/95)

## [1.23.0](https://github.com/neosaastech/Neosaas-app/compare/v1.22.0...v1.23.0) (2026-08-13)

### Features

* Authors admin panel ([13ab616](https://github.com/neosaastech/Neosaas-app/commit/13ab616c55b5e3acb0c66cc8023567cf674f886b)), closes [#93](https://github.com/neosaastech/Neosaas-app/issues/93) [#24](https://github.com/neosaastech/Neosaas-app/issues/24)

## [1.22.0](https://github.com/neosaastech/Neosaas-app/compare/v1.21.0...v1.22.0) (2026-08-13)

### Features

* respect per-author visibility toggles, phone from linked admin ([764965e](https://github.com/neosaastech/Neosaas-app/commit/764965ec3f1b9ecc26da4c73d30654fd69f7efa3)), closes [#93](https://github.com/neosaastech/Neosaas-app/issues/93)

## [1.21.0](https://github.com/neosaastech/Neosaas-app/compare/v1.20.0...v1.21.0) (2026-08-13)

### Features

* link authors to real site admin accounts ([92b3476](https://github.com/neosaastech/Neosaas-app/commit/92b34764c9345b8bd0c35bb1f8ad678c5afb126f))

## [1.20.0](https://github.com/neosaastech/Neosaas-app/compare/v1.19.0...v1.20.0) (2026-08-13)

### Features

* search box in the block picker dialog ([5980d14](https://github.com/neosaastech/Neosaas-app/commit/5980d14e73af9b0f6750f181b04d3fa4507afb4b))

## [1.19.0](https://github.com/neosaastech/Neosaas-app/compare/v1.18.0...v1.19.0) (2026-08-13)

### Features

* real Author module backed by Payload Users, not free text ([8da4626](https://github.com/neosaastech/Neosaas-app/commit/8da46263405a3d8bb290acba9bee64ba69de0bfc))

## [1.18.0](https://github.com/neosaastech/Neosaas-app/compare/v1.17.0...v1.18.0) (2026-08-13)

### Features

* searchable category picker for the categorySlug field ([a783a21](https://github.com/neosaastech/Neosaas-app/commit/a783a216b708feba91536955fe35e9dd3b194e4a))

## [1.17.0](https://github.com/neosaastech/Neosaas-app/compare/v1.16.1...v1.17.0) (2026-08-13)

### Features

* fixed module-anchor at the bottom of every article ([37cc1e2](https://github.com/neosaastech/Neosaas-app/commit/37cc1e20848cf1a96da6c668dbdbe3a30235d0c6))

## [1.16.1](https://github.com/neosaastech/Neosaas-app/compare/v1.16.0...v1.16.1) (2026-08-13)

### Bug Fixes

* pass locale to BlockRenderer on blog article extra blocks ([dfed0a9](https://github.com/neosaastech/Neosaas-app/commit/dfed0a9cbe30c6fa022864c080e76e51e8e15a1e)), closes [#87](https://github.com/neosaastech/Neosaas-app/issues/87)

## [1.16.0](https://github.com/neosaastech/Neosaas-app/compare/v1.15.0...v1.16.0) (2026-08-13)

### Features

* make "related articles" a pilotable block, not a fixed section ([b5b439d](https://github.com/neosaastech/Neosaas-app/commit/b5b439de14b474038458fb8c9b5c0ab23fd23ae9))

## [1.15.0](https://github.com/neosaastech/Neosaas-app/compare/v1.14.1...v1.15.0) (2026-08-13)

### Features

* real author card, related articles, and article layout fixes ([357a731](https://github.com/neosaastech/Neosaas-app/commit/357a731022c3e49a32a8a9cd69b80b5412b9fd99))

## [1.14.1](https://github.com/neosaastech/Neosaas-app/compare/v1.14.0...v1.14.1) (2026-08-13)

### Bug Fixes

* decode HTML entities in table-of-contents heading text ([2ce789f](https://github.com/neosaastech/Neosaas-app/commit/2ce789fba3f2415feb860ffceb5b1c6e840f0193)), closes [#39](https://github.com/neosaastech/Neosaas-app/issues/39)

## [1.14.0](https://github.com/neosaastech/Neosaas-app/compare/v1.13.6...v1.14.0) (2026-08-13)

### Features

* add table of contents and share buttons to blog articles ([ab18b86](https://github.com/neosaastech/Neosaas-app/commit/ab18b868bb80febc7a081e4354d969c7e741fd69))

### Bug Fixes

* localize hardcoded "Par" author byline label on blog posts ([6efd8f1](https://github.com/neosaastech/Neosaas-app/commit/6efd8f1082d298f85f4dbd078872342c643e181a))

## [1.13.6](https://github.com/neosaastech/Neosaas-app/compare/v1.13.5...v1.13.6) (2026-08-13)

### Bug Fixes

* unwrap populated reference.value in PayloadLinkEditor ([23d898b](https://github.com/neosaastech/Neosaas-app/commit/23d898ba36f9110fc0568abbc1a7f3e6c9350746))

## [1.13.5](https://github.com/neosaastech/Neosaas-app/compare/v1.13.4...v1.13.5) (2026-08-10)

### Bug Fixes

* **db:** add payload_post_id/payload_category_id for stable sync upsert ([89d8388](https://github.com/neosaastech/Neosaas-app/commit/89d83884434ee0026f75d4a56530a95c7f1074d0))

## [1.13.4](https://github.com/neosaastech/Neosaas-app/compare/v1.13.3...v1.13.4) (2026-08-10)

### Bug Fixes

* **notifications:** route Header/Footer/Category sync failures to Payload admin ([46e058c](https://github.com/neosaastech/Neosaas-app/commit/46e058c2a99adc293d160142b4ce628955df24a1))

## [1.13.3](https://github.com/neosaastech/Neosaas-app/compare/v1.13.2...v1.13.3) (2026-08-09)

### Bug Fixes

* **docs:** footer rendered at the top instead of the bottom ([7b06543](https://github.com/neosaastech/Neosaas-app/commit/7b065438d930f2c446f071e0c016024f274759a0))

## [1.13.2](https://github.com/neosaastech/Neosaas-app/compare/v1.13.1...v1.13.2) (2026-08-09)

### Bug Fixes

* **docs:** use the real site-wide Footer instead of a half-built stub ([31a938f](https://github.com/neosaastech/Neosaas-app/commit/31a938fa6f633b1008d2121df19371ea43d03958))

## [1.13.1](https://github.com/neosaastech/Neosaas-app/compare/v1.13.0...v1.13.1) (2026-08-09)

### Bug Fixes

* **updates:** honest deploy feedback, prevent double-clicking Apply update ([6ef7c09](https://github.com/neosaastech/Neosaas-app/commit/6ef7c09a6457ac82d8536d7a43c30daf9d3d128c))

## [1.13.0](https://github.com/neosaastech/Neosaas-app/compare/v1.12.9...v1.13.0) (2026-08-09)

### Features

* **notifications:** surface content sync failures in the admin bell ([980fdaf](https://github.com/neosaastech/Neosaas-app/commit/980fdafbac99e4a7f5e7f46d051daf8630e702d1))

## [1.12.9](https://github.com/neosaastech/Neosaas-app/compare/v1.12.8...v1.12.9) (2026-08-09)

### Bug Fixes

* **payload-bridge:** surface field validation errors instead of raw JSON ([5d0ffab](https://github.com/neosaastech/Neosaas-app/commit/5d0ffab099c6e7fa945909b455c281a3d50cf08b))

## [1.7.1](https://github.com/neosaastech/Neosaas-app/compare/v1.7.0...v1.7.1) (2026-07-09)

### Bug Fixes

* **blocks:** implement hero-split end-to-end, fix stale preview link mapping ([0dfe945](https://github.com/neosaastech/Neosaas-app/commit/0dfe945e4fc77fdb60b14ca093756b318c633a94))

## [1.7.0](https://github.com/neosaastech/Neosaas-app/compare/v1.6.1...v1.7.0) (2026-07-08)

### Features

* **content-hub:** editor becomes locale-aware, categories localized, SEO preview ([6f33e8e](https://github.com/neosaastech/Neosaas-app/commit/6f33e8ed6f4a2a8841332a4bd9b06e20d21dc3c5))

## [1.6.1](https://github.com/neosaastech/Neosaas-app/compare/v1.6.0...v1.6.1) (2026-07-08)

### Bug Fixes

* **seo:** remove alternates.languages — crashing every page in production ([1e68bab](https://github.com/neosaastech/Neosaas-app/commit/1e68babf194c28d90faa06db6a4fa1f72bc6ba89))
* **theme:** getThemeConfig deep-merges with defaults — root cause of the outage ([5cb8156](https://github.com/neosaastech/Neosaas-app/commit/5cb8156dfe4ff7753b491acc11473bc6ede66400))

### Reverts

* **i18n+seo:** full rollback — removing alternates alone did not fix prod 500 ([b5d79c2](https://github.com/neosaastech/Neosaas-app/commit/b5d79c24e8d4435ed64616ffd4b526ad431d3ffc))

## [1.6.0](https://github.com/neosaastech/Neosaas-app/compare/v1.5.1...v1.6.0) (2026-07-08)

### Features

* **content-hub:** visual polish to match the Products page ([a7996c7](https://github.com/neosaastech/Neosaas-app/commit/a7996c75ef4c5da42ef670fe4a07e615641d5a27))

## [1.5.1](https://github.com/neosaastech/Neosaas-app/compare/v1.5.0...v1.5.1) (2026-07-08)

### Bug Fixes

* **pages:** block publishing a page with zero blocks ([bb08510](https://github.com/neosaastech/Neosaas-app/commit/bb08510e0ac1b374dd589e72177bea046b9508d0))

## [1.5.0](https://github.com/neosaastech/Neosaas-app/compare/v1.4.0...v1.5.0) (2026-07-08)

### Features

* **i18n+seo:** fix hardcoded <html lang>, add locale switcher, per-page SEO ([96b8cbe](https://github.com/neosaastech/Neosaas-app/commit/96b8cbeb58894918c22a686e24ba2c29bb6b9a7c))

## [1.4.0](https://github.com/neosaastech/Neosaas-app/compare/v1.3.0...v1.4.0) (2026-07-08)

### Features

* **content-hub:** add delete for Pages and Articles ([15d6cb2](https://github.com/neosaastech/Neosaas-app/commit/15d6cb29d6734fbcb2280029968dad9877796f7f))

## [1.3.0](https://github.com/neosaastech/Neosaas-app/compare/v1.2.0...v1.3.0) (2026-07-08)

### Features

* **content-hub:** surface Payload sync failures instead of silent 404s ([a9e6e0f](https://github.com/neosaastech/Neosaas-app/commit/a9e6e0f0d046e3304fd1bdbfe293fc8b09db0930))

## [1.2.0](https://github.com/neosaastech/Neosaas-app/compare/v1.1.2...v1.2.0) (2026-07-08)

### Features

* **pages:** hint that an empty slug creates the home page ([b385487](https://github.com/neosaastech/Neosaas-app/commit/b385487f15707f18cbc9f9e3def5ac801fc29271))

## [1.1.2](https://github.com/neosaastech/Neosaas-app/compare/v1.1.1...v1.1.2) (2026-07-08)

### Bug Fixes

* **updates:** restore legacy env var fallback for GitHub deploy config ([7770818](https://github.com/neosaastech/Neosaas-app/commit/7770818a972e086701fcfe5b93b5448bdacbecac))

## [1.1.1](https://github.com/neosaastech/Neosaas-app/compare/v1.1.0...v1.1.1) (2026-07-08)

### Bug Fixes

* **release:** docker images never got a versioned tag on Docker Hub/GHCR ([6bb34df](https://github.com/neosaastech/Neosaas-app/commit/6bb34df1e45c5e25ea35df23f5ba111596e66f3c))

## [1.1.0](https://github.com/neosaastech/Neosaas-app/compare/v1.0.10...v1.1.0) (2026-07-08)

### Features

* **updates:** configure per-site GitHub target repo from admin/api panel ([dfe36c6](https://github.com/neosaastech/Neosaas-app/commit/dfe36c64b4912d114907d59860bfdf05d0ae760e))

## [1.0.10](https://github.com/neosaastech/Neosaas-app/compare/v1.0.9...v1.0.10) (2026-07-08)

### Bug Fixes

* **ci:** release-live.yml still had the release-please content ([1c8b8b7](https://github.com/neosaastech/Neosaas-app/commit/1c8b8b778278816b84b159068a800795f7a19dbd))

# Changelog

All notable changes to the NeoSaaS boilerplate are documented here.

## Versioning Policy

This project follows [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`), enforced automatically by [semantic-release](https://github.com/semantic-release/semantic-release) from [Conventional Commits](https://www.conventionalcommits.org/) messages. Every push to `release-live` that contains a releasable commit publishes immediately — no manual version bump, no release PR to merge — since `release-live` is the trigger point that propagates updates to every client site (see `scripts/release-sync-boilerplate.sh`):

- **PATCH** (`x.y.Z`) — bug fixes only (`fix:` commits). No new features, no architecture changes.
- **MINOR** (`x.Y.z`) — new features or notable non-breaking changes (`feat:` commits).
- **MAJOR** (`X.y.z`) — different architecture or advanced/breaking new capabilities (`feat!:`, `fix!:`, or a `BREAKING CHANGE:` footer).

## [Unreleased]

## [1.0.9] - 2026-07-08

_Note: originally tagged v1.0.8, renumbered to v1.0.9 to avoid colliding
with a pre-existing, unrelated `v1.0.8` tag left over from an earlier
release cycle (PR #49, 2026-07-07)._

### Fixed
- User avatar and company logo disappearing from the header within a second of loading (a `localStorage` cache was clobbering the state fetched from the API)
- Company logo missing from the companies list and the admin edit form (the `logo` field was dropped in `getCompanies()`'s mapping)
- Inconsistent image cropping across screens — shared component (`CroppedFileInput`) wired into all 5 image pickers (profile avatar, self-service + admin company logo, admin user create/edit avatar)
- Admin avatar upload (user create/edit) was purely cosmetic — never actually persisted server-side; added `/api/admin/users/[userId]/profile-image`
- "Send Test" (Mail Management) sent raw HTML/subject without substituting variables — `{{firstName}}` etc. arrived literally in the test email
- Emails actually sent (signup, password reset) used template types missing from the admin UI — `password_reset` in particular failed silently, no email was ever sent
- 4 commerce email templates (physical/digital/subscription order, payment) were entirely missing from the database
- Order/payment email subjects were always overridden by a hardcoded string, making the admin-editable subject a no-op
- Variables offered in the mail UI's picker didn't match what the send code actually substituted (now derived per template type)
- Email-change notification was never sent (malformed `sendEmail()` call)
- Dynamic variables (`{{siteName}}` etc.) weren't resolved in blog article bodies, unlike pages

## [1.0.7] - 2026-07-07

### Fixed
- Build no longer wipes the database by default (`db:migrate` is additive, `db:hard-reset` is explicit opt-in)
- Logout never actually expired the session cookie (domain + duplicate `Set-Cookie` overwriting each other)
- "Apply update" mechanism (updating client sites): reliable version selection (`releases/latest` instead of `tags`), Vercel deployment confirmed via Deploy Hook + polling instead of relying on the Git webhook alone
- Update mechanism credentials now configurable per site from `admin/api` (no more manual environment variables)

### Added
- Notification bell visible to all users in the private area (previously admin-only)
