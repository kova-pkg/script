/*---
description: String concatenation with + coerces numbers, booleans, null, and undefined
esid: sec-addition-operator-plus
features: [String]
flags: []
---*/
assert.sameValue("x" + 1 + 2, "x12");
assert.sameValue(1 + 2 + "x", "3x");
assert.sameValue("" + true, "true");
assert.sameValue("" + null, "null");
assert.sameValue("" + undefined, "undefined");
