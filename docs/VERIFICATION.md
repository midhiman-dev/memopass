# Verification and release readiness

## Evidence
- Maintainer reported manual smoke testing in Chrome and Edge on 28 November 2026.
- Initial pre-attribution-edit HTML SHA-256: `5ba6ca59e414be876f52c35f6d50a3d502e1dff07110f521ab89314d49bea72e`.
- Both embedded CSP SHA-256 values were independently checked against the actual script and stylesheet. Wordlist count and uniqueness were checked.
- Initial Windows run (maintainer, Node 24.19.0/npm 11.4.2): 2/2 static tests and 100/102 browser executions passed in 53.8s. Both failures were offline file navigation in WebKit and Mobile Safari, after download/content/CSP assertions passed.
- Linux Ubuntu 24.04 CI run [46119962091](https://github.com/midhiman-dev/memopass/actions/runs/46119962091): 2/2 static and 100/102 browser executions passed in 43.9s; same WebKit internal error at file navigation with offline emulation enabled. Earlier Ubuntu 26.04 run failed browser installation; runner pinned to 24.04.
- Correction: block and count HTTP(S) requests before opening the actual downloaded file on all engines, then set offline after navigation and test regeneration. No skipped browsers, no application changes. Verified by both subsequent Windows and Linux runs.
- npm-generated lockfile extracted from the successful dependency-install stage of CI; subsequent runs use npm ci.

- Windows retest at 5e0d120: targeted WebKit/Mobile Safari 2/2 passed (3.7s); full suite 2/2 static and 102/102 browser executions passed (49.1s), no skips. npm ci reported zero vulnerabilities.
- Linux CI [46120846532](https://github.com/midhiman-dev/memopass/actions/runs/46120846532) succeeded at 5e0d120.
- Wordlist: full ordered match to filtered published mirror; official source confirms size and excluded entries. Attribution-only HTML edit leaves script and style unchanged. New commit must pass the workflow before deployment.

## Automated scope
Node tests: CSP integrity, dictionary uniqueness, expected alphabet/count, rejection of unsafe CSP directives. Playwright projects: Chrome, Edge, Firefox, WebKit, emulated Android Chrome and iPhone Safari. Browser tests cover defaults and presets, output structure and entropy, custom word and connector validation, warnings, passphrase counts/separators, masking, themes, clipboard success/fallback (mocked), privacy, fail-closed behavior, CSP blocking, responsive and keyboard behavior, and offline download/file execution. Reports disable screenshots, videos and traces. Test fixtures are synthetic; assertions should not print credential values.

WebKit is an engine test, not real Safari. Mobile emulation is not physical device testing. Real system clipboard behavior and real macOS/iOS Safari require acceptance tests. Testing does not establish cryptographic security or prove all exfiltration paths impossible.

## Release gate
- [x] Review wordlist provenance, modifications and EFF's current copyright policy; mirror-based full comparison and official source spot checks documented in THIRD_PARTY_NOTICES.md.
- [x] Generate and commit package-lock.json.
- [x] Review dependency audit (maintainer reported zero vulnerabilities on npm ci).
- [x] Pass static verification and all six browser projects in CI at 5e0d120; re-run for deployment commit.
- [ ] Manual acceptance: real system clipboard and physical Safari/iOS where available. Document limitations if unavailable; automated offline tests passed across all six projects.
- [ ] Review security notes and limitations.
- [ ] Configure Pages source as GitHub Actions.
- [ ] Dispatch verification workflow on main with publish enabled after the above checks.
- [ ] Verify deployed HTTPS page, CSP and clean offline download; tag v1.0 only after acceptance.

## Maintaining the baseline
Keep the production app a single HTML file. Tests and development dependencies are not deployed. Use the CI report to investigate failures, not to bypass checks. Never paste a real credential into issue reports. For an independent audit, consult a security specialist.
