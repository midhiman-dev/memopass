# MemoPass

A single-file, browser-based generator for memorable structured passwords and random passphrases. No application backend, tracking, external runtime libraries or persistent application storage.

**Status:** v1.0 release candidate. Chrome and Edge manual smoke tests reported by the maintainer; automated cross-browser results and wordlist provenance review are pending. Do not treat this as an audited security product.

## Use locally
Open `index.html` in a trusted modern browser. Pattern mode starts at Strong; passphrase mode starts at six words. Choose a stronger configuration if the below-60-bit warning appears. Reveal or copy only when necessary. The offline download is a fresh application copy, not a password export. Verify a downloaded copy before use.

Prefer a trusted password manager and unique, fully random credentials for sensitive accounts; enable MFA or passkeys. Never reuse passwords or choose personal information for custom words.

## Design
Web Crypto getRandomValues → unbiased rejection sampling → distinct word selection → password/passphrase formatting → estimated entropy → masked output or clipboard. The SHA-256 CSP pins the inline script and stylesheet and restricts resource loading. Entropy is calculated from random choices only (fixed separators, case and chosen words contribute zero). CSP does not establish the trustworthiness of future hosted versions.

## Development and tests
Node.js 22+ is required only for development. The application itself is unchanged and has zero runtime dependencies.

```sh
npm install
npx playwright install
# Install branded Chrome/Edge if not already installed:
npx playwright install chrome msedge
npm test
npx playwright show-report
```

Use `npx playwright test --project=Firefox` or `npm run test:ui` for focused debugging. On Linux, install browser system dependencies with `npx playwright install --with-deps`. The exact Playwright dependency is pinned; commit an npm-generated package-lock.json before release to make installs reproducible. CI uses npm ci once a lockfile exists.

See [test plan](docs/VERIFICATION.md), [security model](SECURITY.md) and [third-party notices](THIRD_PARTY_NOTICES.md). Tests use generated synthetic credentials only. Never use a real credential in tests or share reports containing secrets.

## Hosting
Target URL: https://midhiman-dev.github.io/memopass/ (not confirmed live). In repository Settings → Pages, choose **GitHub Actions** as source. The verification workflow runs on push and pull request. To publish after review, manually dispatch it on main with the publish input enabled. Deployment depends on successful tests and packages only index.html and .nojekyll. Complete the release checklist first; do not enable branch-based deployment as it bypasses the test gate.

## Licence
Application code: MIT, see LICENSE. The inherited embedded wordlist has separate provenance/attribution requirements; see THIRD_PARTY_NOTICES.md. It is not relicensed under MIT.
