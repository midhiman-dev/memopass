# Third-party notices

## Embedded dictionary

Adapted from the **EFF Long Wordlist**, created by Joseph Bonneau for the Electronic Frontier Foundation (2016).

- Original: https://www.eff.org/files/2016/07/18/eff_large_wordlist.txt
- Project and usage: https://www.eff.org/dice
- EFF's current copyright policy: https://www.eff.org/copyright (CC BY 4.0 International for original material unless otherwise noted).
- Licence: https://creativecommons.org/licenses/by/4.0/
- The inherited baseline cited CC BY 3.0 US; EFF's current published default policy is CC BY 4.0. The application MIT licence does not supersede the wordlist's separate attribution terms.

Modifications: removed dice indices and four hyphenated entries (`drop-down`, `felt-tip`, `t-shirt`, `yo-yo`); embedded the remaining words as a space-separated JavaScript string. No new words added. 7,772 unique lowercase ASCII words.

Verification on 28 November 2026: the complete embedded sequence matches the filtered 7,776-word public mirror at https://github.com/alanbarr/diceware/blob/master/eff_large_wordlist.txt (Git blob 43f88a929ca6835602d6d090bbb8828ceddffe90). The official EFF text confirms 7,776 entries and all four exclusions. The full ordered comparison was against the mirror, not a byte-for-byte comparison with a directly downloaded official file.

SHA-256 of newline-joined embedded words with a final LF: `18586c092f641ecd1a471dd6ab35618ab69f0aa7483486424f7caf0996d06259`.

## Development tooling

Playwright is a development-only test dependency (Apache-2.0); see its distributed licence. No Playwright code is shipped in the Pages application.
