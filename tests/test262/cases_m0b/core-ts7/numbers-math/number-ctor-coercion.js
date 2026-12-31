/*---
description: Number() converts strings, booleans, null, and undefined according to ToNumber
esid: sec-number-constructor-number-value
features: [Number]
flags: []
---*/
assert.sameValue(Number("42"), 42);
assert.sameValue(Number("  "), 0);
assert.sameValue(Number(true), 1);
assert.sameValue(Number(false), 0);
assert.sameValue(Number(null), 0);
assert.sameValue(Number(undefined), NaN);
