/*---
description: Remainder operator preserves dividend sign and produces NaN for zero divisor
esid: sec-numeric-types-number-remainder
features: [Number]
flags: []
---*/
// kova-expected-gap: remainder signed-zero / NaN edge-case mismatch in x.script.ts
assert.sameValue(7 % 3, 1);
assert.sameValue(-7 % 3, -1);
assert.sameValue(7 % -3, 1);
assert.sameValue(-7 % -3, -1);
assert.sameValue(-6 % 3, -0);
assert.sameValue(5 % 0, NaN);
