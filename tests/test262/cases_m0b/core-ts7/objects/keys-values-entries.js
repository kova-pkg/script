/*---
description: Object.keys, values, and entries reflect own enumerable properties consistently
esid: sec-object.keys
features: [Object]
flags: []
---*/
const obj = { a: 1, b: 2, c: 3 };
assert.compareArray(Object.keys(obj), ["a", "b", "c"]);
assert.compareArray(Object.values(obj), [1, 2, 3]);
const entries = Object.entries(obj);
assert.sameValue(entries.length, 3);
assert.compareArray(entries[1], ["b", 2]);
