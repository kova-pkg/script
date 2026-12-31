/*---
description: Number.isSafeInteger enforces the inclusive [-2^53+1, 2^53-1] range
esid: sec-number.issafeinteger
features: [Number]
flags: []
---*/
assert.sameValue(Number.isSafeInteger(9007199254740991), true);
assert.sameValue(Number.isSafeInteger(-9007199254740991), true);
assert.sameValue(Number.isSafeInteger(9007199254740992), false);
assert.sameValue(Number.isSafeInteger(-9007199254740992), false);
assert.sameValue(Number.isSafeInteger(1.5), false);
