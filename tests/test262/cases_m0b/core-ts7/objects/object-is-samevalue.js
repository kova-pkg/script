/*---
description: Object.is implements SameValue equality for NaN and signed zeros
esid: sec-object.is
features: [Object.is]
flags: []
---*/
assert.sameValue(Object.is(NaN, NaN), true);
assert.sameValue(Object.is(+0, -0), false);
assert.sameValue(Object.is(0, 0), true);
assert.sameValue(Object.is(-0, -0), true);
assert.sameValue(Object.is(null, undefined), false);
assert.sameValue(Object.is("a", "a"), true);
