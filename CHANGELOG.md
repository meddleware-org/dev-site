# Changelog — @meddleware/dev

## [Unreleased]

## [0.0.53] - 2026-12-12

- The head advertises the platform's updates feed (RSS, JSON Feed and Atom) on every page (FU-0188).

## [0.0.52] - 2026-12-12

- The APIs page says the access gate's errors can be had as RFC 9457 problem documents (`Accept: application/problem+json`, gateway 0.0.41), with the same `error` and `code` members (FU-0278).

## [0.0.51] - 2026-12-10

- A page lists every public API with its base address, the document that describes it for a machine and the shape of its errors (`/platform/apis`, FU-0187): the status, content hub and Link in Bio descriptions, the registry and sign-in standards, and the APIs with none yet.

## [0.0.50] - 2026-12-10

- Moves to the republished testnet packages (`@meddleware/access-gate-client` 0.0.17, `@meddleware/sealed-storage-client` 0.0.30, FU-0244), `@meddleware/frontend-config` 0.0.21 with the documentation lint on, and Playwright 1.66 (FU-0152); the CI font step no longer needs python3. The testnet on-chain ids in the pages follow the republish.

## [0.0.49] - 2026-12-10

### Added

- The platform section has a lean self-hosting guide (`docs/platform/self-hosting.md`): what you would run, in what order, what each part needs, and where each part's own instructions are (FU-0170).
- The standards page lists Atom 1.0 as built and switched off (it ships with the next content hub release).
- The standards page lists the identity standards in use: OpenID Connect, PKCE, RFC 9207, RFC 9068, `private_key_jwt`, DPoP, Back-Channel Logout, AuthZEN, Problem Details and the wallet sign-in message; its `security.txt` row now says every public host, not only Link in Bio (FU-0189).

### Fixed

- Spelling (D117, FU-0064): The access-gate on-chain page says `Meddleware` (it said `MeddleWare`).

## [0.0.48] - 2026-12-06

### Changed
- The toolchain pages name Sui 1.85.2 (testnet and mainnet channel) and Walrus 1.60.2 mainnet / 1.61.0 testnet, and suiup 0.1.1.
- The Token Issuance deploy examples use `gasBudget: 1_500_000_000n`: a package publish costs about 1.05 SUI of gas on current networks (0.5 SUI fails with `InsufficientGas`).
- The indexer's OpenAPI description is for indexer 0.0.24.

## [0.0.47] - 2026-12-06

### Added
- A sitemap (`/sitemap.xml`, written by VitePress at build time) and a `Sitemap:` line in `robots.txt`; site-level Open Graph tags.
- An OpenAPI 3.1 description of the read indexer at `/openapi/sui-indexer.json` (tested against the routes table of `sui/indexer`), listed with the content hub's API and the owned feeds in `llms.txt`.
- `llms.txt` tells an agent to read which network a tool runs on from the overview notice or the dashboard, not to assume it.

### Changed
- The re-seal sample reads the key servers from `sealCommittee('testnet')` instead of typing an id (FU-0062).

## [0.0.46] - 2026-12-06

### Changed
- `@meddleware/token-issuance-client` ^0.0.18 (the template that the token issuance pages document is 1.0.15). `minimatch` 11.0.10 in
  the lock file (advisory; development tools only).

## [0.0.45] - 2026-12-05

### Added
- Every page's footer carries the trading disclosure a company's website must show ("Meddleware is a trading name of Meddleware Ltd,
  registered in England and Wales, company no. 17599393. Registered office: …" and a contact address), from `@meddleware/vitepress-theme` 0.0.10.
- Design system: `TradingDisclosure` and `AppToolShell`'s `disclosure` prop on the Components page; `notice.json` (the footer notice data) on
  the Tokens page.

### Changed
- `@meddleware/vitepress-theme` ^0.0.10, `@meddleware/ui` ^0.1.49 and `@meddleware/design-tokens` ^0.1.16.

## [0.0.44] - 2026-11-27

- Documentation pass (workspace documentation standard): every code file has a header and line-level comments, every declaration a doc comment; `CONTRIBUTING.md` and `AGENTS.md` are new. The two parked draft pages carry a follow-up id (FU-0208) on every `TODO` and open with their title. The files synced from `@meddleware/frontend-config` now carry that package's commented templates (`npx mw-sync --write`). The built site is identical to the previous commit's.

## [0.0.43] - 2026-11-20

- **Meddleware for developers** (copy review 2, approved 2026-11-20): a purpose-led home page; "How it fits together" (the layers every
  tool is built from); the tools listed as "Available now", each naming what it runs on; the treasury in the footer (vitepress-theme
  0.0.7 `footerLinks`).

## [0.0.42] - 2026-11-20

- **Platform: "Standards we use"** (`/platform/standards`): every open standard the platform speaks today, what it is for, where and
  whether it is switched on, from a sweep of every repository (2026-11-20); IETF numbers checked at the RFC Editor. A change that adds a
  standard adds its row in the same change (CLAUDE.md, "The platform section").
- CI: `HOME=/root` is set on the browser-test command only, not the whole job, so the runner no longer warns that it cannot read
  `/root/.docker/config.json`.
- `overrides.chrome-launcher: ^1.2.3`: Lighthouse CI (`@lhci/cli` 0.16.1, the newest) still asks for chrome-launcher 0.13, which pulls
  the deprecated `rimraf` 3, `glob` 7 and `inflight`; 1.2.3 drops them and Lighthouse CI runs unchanged (checked locally). Remove the
  override when `@lhci/cli` moves to chrome-launcher 1.

## [0.0.41] - 2026-11-19

- **Security:** the image is built on static-server 0.1.13 (Go 1.26.11), which fixes CVE-2026-97054 (HIGH, `net/http`) found in
  the 0.1.12 server by the release scan.

## [0.0.40] - 2026-11-19

- Shared packages for the storage rule (D134): nothing is stored before the visitor acts (`@meddleware/ui` remembers the colour
  mode only when asked, `wallet-adapter` keeps a chosen network for the tab only, the docs theme stores no colour mode, expired upload
  records are swept); `e2e/storage.spec.ts` checks it on every build.

## [0.0.39] - 2026-11-18

### Changed

- The components page describes `UiFieldHint` as it now behaves (`@meddleware/ui` 0.1.44): the help text is a `<small>` popover drawn in the top layer beside the button, so a table or dialog around it never clips it; it opens on hover, focus and press, and moves to the side of the button where it fits on screen.

## [0.0.38] - 2026-11-12

### Added

- A design-system page, "Brand mark and shared assets": the Kopimi K, `BrandMark`, the shared favicon set `@meddleware/ui/brand/*`, `brandIcons` in `@meddleware/frontend-config`, what the VitePress theme provides, the vendoring rule for third-party assets and the rules against web fonts, third-party hosts and tracking.

### Changed

- The company mark is in the navigation bar, and the site serves the shared favicon set and a web manifest from `@meddleware/vitepress-theme` 0.0.5; the site's own `favicon.svg` is gone and no Inter font is loaded.
- The components page documents `AppToolShell` with the mark in the header, `docsUrl` / `devUrl` as a URL or `false`, and `pageHeading`; the frontend-config and vitepress-theme pages describe `brandIcons` and the brand files.
- The image's Content-Security-Policy no longer allows https images (`img-src 'self' data:`); no page uses one.
- `@meddleware/ui` ^0.1.42, `@meddleware/frontend-config` ^0.0.8, `@meddleware/vitepress-theme` ^0.0.5, `@meddleware/wallet-adapter` ^0.0.23, `@meddleware/token-issuance-client` ^0.0.16 (the samples compile against them).

### Internal

- `tests/dist-brand.test.mjs` checks the built site (icon set and manifest, one SVG icon link per page, the mark in the navigation bar, no font file or font preload, no third-party origin); CI runs it after the build with `REQUIRE_DIST=1`. `tests/design-system-docs.test.mjs` also ties the brand and `AppToolShell` documentation to the installed `@meddleware/ui`.
- `DO_NOT_TRACK: "1"` in every workflow's `env`; the unit-test timeout is 60 s (the sample type-check outlasted 5 s under parallel workers).

## [0.0.37] - 2026-11-08

### Fixed

- The Token Issuance page says the coin name stays changeable by the `MetadataCap` holder (symbol and decimals are permanent); on-chain pages come from template 1.0.14.

### Added

- Pages for developers that were missing: Token Issuance (the client, the compiled template and its patcher, the publish and finalize transactions, the result and the errors that mean a coin exists), Treasury (what the console reads, its configuration, the JSON each `access_gate` object renders as, the BCS event layouts and event pruning), the read indexer (routes, parameters, response shapes, caching, freshness, running your own), and a Libraries section: `wallet-adapter` (`useWallet`, `useNetwork` and `explorerNetwork`, `selectBuiltNetwork`, `createToolWallet`, the testing entry), `web-utils`, `frontend-config` (every export and bin, the CSP profiles, `mw-sync`, `mw-network-status`, `meddlewareApp`, `vueTestConfig`), `walrus-storage-kit` and `vitepress-theme`. `AppToolShell`, the remaining components, the composables and the runtime endpoint configuration are in the design-system pages.
- The developer detail cut from the docs-site reference pages (FU-0063): the Walrus result types and the access-proof wire format, the gateway protocol and event pruning, the Treasury JSON shapes, event names and BCS notes, and the Sealed Storage committee, session key, discovery pointer and SDK surface.
- `NetworkNotice` (home, getting started, the Sui overview): "Live on Sui testnet; mainnet is coming." or "Live on Sui testnet and mainnet.", read from `docs/.vitepress/network.json`, which `npm run gen:network` writes from the clients' deployment records and CI checks (`npm run check:network`). No page claims a network is live in prose.
- The Sealed Storage page lists the testnet key servers and the three mainnet Open-mode servers, labelled "mainnet, not yet used: no mainnet `sealed_storage` deployment". Every id is in `meddleware.onchainIds.otherIds` with its reason; a test keeps the page and the list equal.
- Tests: page front matter, sidebar and navigation links, banned wording, the network notice, the Seal committee. The browser tests cover 31 pages (up from 5).

### Changed

- Content reviewed against the real packages and fixed: the toolchain pins (Sui CLI `v1.81.0`, Walrus CLI `v1.57.0`, Node requirements per package), the local-development commands and repository names (the old page said `cd dev` and `cd docs`), the `access_gate` testnet table (published-at differs from the original id since version 2), pass reads (`variant`, not `usesRemaining`), the eight event kinds (not seven) and abort codes 13 to 16, `relayGateConfig`'s arguments, FROST for Walrus costs, the gateway page (three implementations: the Rust Cloudflare Worker is the live one, the Rust/Axum server buffers bodies and is for small-body upstreams, the TypeScript Worker is superseded), and the relay settings.
- The dead "More blockchains" navigation entry, the white-label comments and the DAO placeholder are gone; the navigation lists Getting started, Sui, Libraries, Design system, the API reference of the four clients and the user docs.
- Build scripts now come from `@meddleware/vitepress-theme` 0.0.4 (`mw-gen-onchain`, `mw-check-onchain-ids`, `mw-gen-llms-full`, `mw-check-dist-no-audit`) and `@meddleware/frontend-config` 0.0.7 (`mw-audit-gate`, `mw-third-party-licenses`, `mw-check-csp-inline`, `mw-sync`); the local copies and their tests are removed. `npx mw-sync --check` and `npm run check:network` run in CI.
- Takes `@meddleware/ui` ^0.1.40, `@meddleware/access-gate-sui` ^0.0.12, `@meddleware/token-issuance-template-sui` ^1.0.12, `@meddleware/wallet-adapter` ^0.0.22, and adds `@meddleware/token-issuance-client` and `@meddleware/web-utils` for the checked samples.
- The sidebar keeps a focused item out from under the navigation bar (WCAG 2.4.11): provided by `@meddleware/vitepress-theme` 0.0.4.

## 0.0.36 — 2026-11-06

### Added

- `LICENSE` (0BSD), a README, and `tests/design-system-docs.test.mjs`: the design-system pages may name only custom properties and components that exist in the installed packages.

### Changed

- Takes `@meddleware/ui` ^0.1.39 (the tab list items use `role="none"`) and the Dependabot merges of 2026-11-06: image bases `static-server` 0.1.12 and a refreshed `node` build image, and newer dev tools.

## 0.0.35 — 2026-11-05

### Fixed

- The footer's legal links are no longer hidden behind the fixed sidebar (`@meddleware/vitepress-theme` 0.0.2); VitePress 2.0.0-alpha.21.
- The design-system pages match the released packages: component slots and defaults, the explorer links, `--control-border`, the scale, motion, shape and layering tokens, the contrast gate, and the shared packages.

### Added

- `npm run check:csp` runs in CI (as in docs-site).

### Changed

- Dependency alignment: `@meddleware/ui` ^0.1.38 (form-field edge contrast, sticky-offset and focus-not-obscured fixes), `@meddleware/design-tokens` ^0.1.13, `@meddleware/web-utils` ^0.0.2 and `@meddleware/frontend-config` ^0.0.2.

## 0.0.34 — 2026-10-31

- Shared VitePress theme and accessibility gates

## 0.0.33 — 2026-10-30

- Dependency updates (minor and patch groups) and workflow action bumps. No source change.

## 0.0.32 — 2026-10-30

- Point the developer-docs and indexer links at the machine zone (ADR-0005); current @meddleware packages.

## 0.0.26 (2026-10-22)

### Security

- The image's Content-Security-Policy is `connect-src 'self'` (was `'self' https:`): the site's local search and footer load same-origin files only. A headless Chromium probe against the built site under the new policy found search results and the footer working with zero violations, and a deliberate cross-origin `fetch` is blocked. A test pins the directive.

## 0.0.25 (2026-10-22)

### Changed

- Image base: static-server 0.1.11 (Go 1.26.10 standard library, CVE-2026-111943, so the scan-before-sign gate passes).

## 0.0.24 (2026-10-19)

### Changed

- The platform-terms note and the Access Gate integration sample quote the re-priced defaults (workspace cost
  model, decision D57): a 0.0005 SUI commission floor, so a paid pass costs at least 0.005 SUI. Release together
  with `@meddleware/access-gate-sui` 0.0.7 (the generated on-chain pages).

## 0.0.23 (2026-10-18)

### Added

- Build-time drift check `scripts/check-onchain-ids.mjs`: the build fails when a hand-written page carries a
  32-byte `0x…` id that is not a current testnet id in the `deployments` of `@meddleware/access-gate-client` /
  `@meddleware/seal-client` (the Seal key-server ids are allowlisted in the script), or when the testnet table in
  `docs/sui/index.md` lacks one of its four ids; `scripts/check-dist-no-audit.mjs` fails the build if an audit
  page reaches `dist/`.
- A `test` script (vitest): the id check, the package contents, and a type-check of every fenced `ts` sample
  against the installed `@meddleware/*` / `@mysten/*` packages (`tests/samples.test.mjs`). CI and both release
  workflows run it.

### Changed

- Access Gate gateway guide and the relay self-host guide describe protocol v2 (`nft-gate:access:v2`, audience
  bound to the gateway origin, gate and network) and the required `GATEWAY_ORIGIN`, `NETWORK`, `NFT_TYPE`, `GATE_ID`;
  the `409` codes (`redeemed`, `leased`); `UPSTREAM_AUTH_HEADERS` as a JSON array; the Rust gateway needs
  `ALLOW_INSECURE_HTTP` for an `http://` upstream and `REDIS_URL` with `SINGLE_USE`.
- Samples follow the current client signatures: `buildAccessProof` takes `gateway`, `gateId` and `network`;
  `createGatedAccess` and `createRelayAccessToken` take `gateId` and `network` (new `createRelayAccessToken`
  sample); the Seal sample sets `accessGateOriginalId`, says that sealing to a gate with transferable passes is
  refused (`allowTransferableGates`), and passes the registry to `parseSealedManifest`; the lifetime and
  attribute samples `await` the transaction builders; the single-use sample is self-contained.
- Dependencies: sui-token-template ^1.0.9, design-tokens ^0.1.10, walrus-client ^0.0.28, nft-gate-client ^0.0.17,
  seal-client ^0.0.20, access-gate-client ^0.0.9 (the clients are now dev dependencies, for the checks) and the
  tooling updates; image base static-server 0.1.8.
- The npm release gate calls the full CI workflow (`node-ci.yml`), as the image release does.
- `CLAUDE.md` and `SECURITY.md` describe the real pipeline (checks, id check, sample type-check, packaging).

### Fixed

- The npm package no longer carries the internal audit (`docs/audit/`), the generated copies of the Move
  packages' pages (`docs/sui/onchain/`, `docs/.vitepress/generated/`) or the VitePress cache (36 files, was 62).

## 0.0.17 (2026-10-03)

- Blob reads use walrus-client's `readBlob` (timeout, size cap, strict consistency check) in the
  Walrus Storage and Sealed Storage samples instead of a bare `fetch`.
- Served with clean URLs and a real 404 page (static-server 0.1.4 `CLEAN_URLS`, `NOT_FOUND_PAGE`).
- `@meddleware/*` dependencies at their latest versions.

## 0.0.16 (2026-10-02)

- Ships the brand favicon (`/favicon.svg`); browsers no longer log a 404 for `/favicon.ico`.

## 0.0.15 (2026-10-02)

- Testnet deployments: the version-gated `access_gate` `0xa55789…` and `seal_policies` `0x61c4aa…`,
  with their shared version objects (`PlatformConfig`, `PolicyConfig`); the superseded packages are
  listed. On-chain pages from `@meddleware/access-gate-sui` 0.0.5 and `@meddleware/seal-policies-sui`
  0.0.6.
- Sealed Storage guides: `SealController` and `buildPublishSealedContentTx` take `policyConfigId`;
  policy signatures include `&PolicyConfig`; custom policies are told to version-gate upgradeable
  packages; the custody note follows the package's `CUSTODY.md` lifecycle.

## 0.0.14 (2026-10-01)

- Runs on static-server 0.1.3 (per-response CSP script nonce for Cloudflare JavaScript
  Detections, HSTS, Permissions-Policy).
- Sealed Storage guide: `SealController` takes `originalId` + `publishedAt` from
  `@meddleware/seal-client/deployments` (the old `packageId` option no longer exists).
- Deployments table lists original ID and published-at (seal_policies v2).

## 0.0.1

Initial release. Developer documentation site at `dev.meddleware.co.uk` covering:

- Getting started: toolchain prerequisites, local development
- Design system: consuming `@meddleware/design-tokens` and `@meddleware/ui`
- Sui development: environment setup, PTB patterns
- Per-service integration guides: Walrus Storage, Sealed Storage, Access Gate, DAO

## [0.0.31] - 2026-10-24

### Changed

- Protocol pages: the access message is `access-gate-gateway:access:v3`, the loop marker `Via: 1.1 access-gate-gateway`; the Move packages are `sealed_storage` and `token_issuance_template` (ADR-0004).
- `robots.txt`, a curated `llms.txt` and a generated `llms-full.txt` (the whole site in one file, built after `vitepress build`).

## [0.0.30] - 2026-10-24

### Fixed

- The gateway guide is titled "Deploy the access-gate gateway" (it still said "NFT gate gateway").

## [0.0.29] - 2026-10-24

### Changed

- Dependencies on the latest package releases (`access-gate-sui` 0.0.9, `access-gate-client` 0.0.11, `access-gate-gateway-client` 0.0.20, `ui` 0.1.33, `wallet-adapter` 0.0.18); pages name the access-gate gateway `access-gate-gateway` (workspace naming convention, ADR-0003).

## [0.0.28] - 2026-10-24

### Fixed

- The image publish workflow pushed to the old repository name (`dev`); it now publishes `dev-site`, the name `config/images.yaml` pins. No code change.

## [0.0.27] - 2026-10-24

### Changed

- Renamed from `dev` to `dev-site` (workspace naming convention, `docs/architecture/ADR-0003-naming.md`). No code change beyond names, paths, hostnames and dependency names; the history below keeps the old names.

## [0.0.25] - 2026-10-22

### Changed

- Image base: static-server 0.1.11 (Go 1.26.10 standard library, CVE-2026-111943, so the scan-before-sign gate passes)

## [0.0.22] - 2026-10-09

### Changed

- Release gate: the release runs the full CI workflow, the image is scanned (fixable CRITICAL/HIGH fail) before it is signed, third-party licence notices are served at /THIRD_PARTY_LICENSES and the lockfile ships in the image for SBOM tools

## [0.0.21] - 2026-10-09

### Changed

- Testnet identifiers now match the 2026-10-09 publications (the previous release built without its docs edits); the audit file is excluded from the site

## [0.0.20] - 2026-10-09

### Changed

- Image base static-server 0.1.7 (Go 1.26.9) and an explicit non-root USER; merged tooling updates; the audit file is excluded from the site (srcExclude)

## [0.0.19] - 2026-10-09

### Changed

- sui-token-template ^1.0.8 on-chain pages

## [0.0.18] - 2026-10-09

### Changed

- Testnet identifiers follow the 2026-10-09 publications (access-gate-sui 0.0.6, seal-policies-sui 0.0.7); ui ^0.1.31, design-tokens ^0.1.9; image base static-server 0.1.6

