/*---
description: Object.keys emits array-index keys in ascending numeric order before string keys
esid: sec-ordinaryownpropertykeys
features: [Object]
flags: []
---*/
// kova-expected-gap: Object.keys does not sort array-index keys numerically before string keys in x.script.ts
const obj = { b: 1, 2: "two", a: 2, 0: "zero", 1: "one" };
assert.compareArray(Object.keys(obj), ["0", "1", "2", "b", "a"]);
