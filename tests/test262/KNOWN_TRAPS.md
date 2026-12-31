# Known Runtime Traps & Strict-Mode Parse Gaps (M0-B Audit)

The following genuine ECMAScript conformance failures were discovered when
running the expanded M0-B Test262 suite against `kova-pkg/script @ 5572736`
(`kova 0.4.5`). Because `scripts/test262_runner.mjs --strict` intentionally
refuses to downgrade non-phased runtime traps (`exit 101`) or silent accepts
(`exit 0` on negative parse tests) into `GAP` entries, they are documented
explicitly here instead of being silently hidden or weakening the runner gate:

## Hard Runtime Traps (`exit 101`)

1. **`Array.prototype.flat(Infinity)`**
   - Expression: `[1, [2, [3, [4]]]].flat(Infinity)`
   - Observed: `exit 101` — `keel runtime trap: float to integer cast out of range or NaN`
   - Tracking: handle `+Infinity` depth without casting `f64` directly to `i64`.

2. **`BigInt` exponentiation beyond signed `i64`**
   - Expression: `2n ** 64n`
   - Observed: `exit 101` — `keel runtime trap: arithmetic overflow`
   - Tracking: arbitrary-precision BigInt backing (or checked RangeError) outside signed `i64`.

3. **`BigInt(string)` beyond signed `i64`**
   - Expression: `BigInt("12345678901234567890")`
   - Observed: `exit 101` — `keel runtime trap: float to integer cast out of range or NaN`
   - Tracking: arbitrary-precision decimal string parsing for `BigInt(...)`.

## Silent Strict-Mode Parse Accepts (`exit 0` on `negative.phase: parse`)

4. **Strict-mode duplicate formal parameter names**
   - Fixture preserved at `tests/test262/pending_strict/strict-duplicate-param-negative.js`
   - Source: `"use strict"; function bad(a, a) { return a; }`
   - Observed: `exit 0` (expected `exit 2`, `PHASE:parse`, `SyntaxError`).

5. **Strict-mode legacy octal integer literals**
   - Fixture preserved at `tests/test262/pending_strict/strict-octal-negative.js`
   - Source: `"use strict"; var n = 0755;`
   - Observed: `exit 0` (expected `exit 2`, `PHASE:parse`, `SyntaxError`).
