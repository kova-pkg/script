/*---
description: Symbol-keyed properties are excluded from Object.keys
esid: sec-object.keys
features: [Symbol]
flags: []
---*/
const sym = Symbol("hidden");
const obj = { a: 1, [sym]: 2 };
assert.sameValue(obj[sym], 2);
assert.compareArray(Object.keys(obj), ["a"]);
