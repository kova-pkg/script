/*---
description: Number.isNaN does not coerce non-number arguments unlike global isNaN
esid: sec-number.isnan
features: [Number]
flags: []
---*/
assert.sameValue(Number.isNaN(NaN), true);
assert.sameValue(Number.isNaN(0 / 0), true);
assert.sameValue(Number.isNaN("NaN"), false);
assert.sameValue(Number.isNaN(undefined), false);
assert.sameValue(isNaN("NaN"), true);
assert.sameValue(isNaN(undefined), true);
