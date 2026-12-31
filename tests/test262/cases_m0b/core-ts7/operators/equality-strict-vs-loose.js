/*---
description: Strict equality distinguishes types and NaN while loose equality coerces primitives
esid: sec-abstract-equality-comparison
features: [equality]
flags: []
---*/
assert.sameValue(0 === -0, true);
assert.sameValue(NaN === NaN, false);
assert.sameValue(null === undefined, false);
assert.sameValue(null == undefined, true);
assert.sameValue(0 == "", true);
assert.sameValue("42" == 42, true);
assert.sameValue("42" === 42, false);
assert.sameValue(false == 0, true);
