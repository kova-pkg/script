/*---
description: Object.fromEntries constructs an object from key-value pair iterables
esid: sec-object.fromentries
features: [Object.fromEntries]
flags: []
---*/
const map = new Map([["a", 1], ["b", 2]]);
const obj = Object.fromEntries(map);
assert.sameValue(obj.a, 1);
assert.sameValue(obj.b, 2);
const overwritten = Object.fromEntries([["k", 1], ["k", 2]]);
assert.sameValue(overwritten.k, 2);
