/*---
description: Number.isFinite rejects non-numbers while global isFinite coerces
esid: sec-number.isfinite
features: [Number]
flags: []
---*/
assert.sameValue(Number.isFinite(42), true);
assert.sameValue(Number.isFinite(Infinity), false);
assert.sameValue(Number.isFinite(-Infinity), false);
assert.sameValue(Number.isFinite(NaN), false);
assert.sameValue(Number.isFinite("42"), false);
assert.sameValue(isFinite("42"), true);
