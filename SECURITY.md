# Security policy

MemoPass generates credentials on the client using the browser's Web Crypto API. Unbiased sampling and distinct word selection are used; the displayed entropy is a model of generator choices, not a guarantee against a real attacker. A custom first word has zero estimated entropy. The 60-bit threshold is a product warning, not a universal security standard.

## Threat model and limits
- No intentional application network requests, backend, analytics, cookies or persistent storage. Hosting providers can receive normal request metadata.
- Hash-based CSP restricts resource execution/loading but cannot protect against a publisher who changes both source and policy, malicious browser extensions, compromised devices, developer tools or all navigations.
- Masking prevents casual observation only. Clipboard history, OS sync and password managers may retain a copied value. Offline copies do not receive security updates.
- No independent cryptographic/security audit has been performed. Wordlist provenance and attribution review is documented in THIRD_PARTY_NOTICES.md; full comparison was mirror-based.

## Reporting
Use GitHub's private vulnerability reporting feature if enabled (Security → Report a vulnerability). If unavailable, ask for a private reporting channel without disclosing exploit details publicly. Do not include generated or real credentials, clipboard contents or personal data in reports. Include affected commit, browser version, reproduction steps using synthetic data and expected/observed behavior.

## Maintenance
After intentional CSS/JS edits, run `npm run csp:update`, review the resulting diff, then run `npm test`. Do not regenerate CSP hashes for unreviewed changes. Verify the source and release commit before publishing or downloading offline.
