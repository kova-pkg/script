/*---
description: Math.round rounds halves toward +Infinity while Math.trunc drops fraction toward zero
esid: sec-math.round
features: [Math]
flags: []
---*/
// kova-expected-gap: Math.round / Math.trunc signed-zero or half-rounding mismatch in x.script.ts
assert.sameValue(Math.round(2.5), 3);
assert.sameValue(Math.round(-2.5), -2);
assert.sameValue(Math.trunc(2.9), 2);
assert.sameValue(Math.trunc(-2.9), -2);
assert.sameValue(Math.trunc(-0.5), -0);
