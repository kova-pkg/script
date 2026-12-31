/*---
description: for-in visits enumerable string keys of an object
esid: sec-for-in-and-for-of-statements
features: [control-flow]
flags: []
---*/
const obj = { a: 1, b: 2, c: 3 };
const keys = [];
for (const k in obj) keys.push(k);
assert.compareArray(keys.sort(), ["a", "b", "c"]);
