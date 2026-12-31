/*---
description: Symbol() always produces a globally unique symbol even with identical descriptions
esid: sec-symbol-constructor
features: [Symbol]
flags: []
---*/
const s1 = Symbol("dup");
const s2 = Symbol("dup");
assert.sameValue(s1 === s2, false);
assert.sameValue(typeof s1, "symbol");
