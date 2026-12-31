/*---
description: Reflect.get, set, has, and deleteProperty operate on target objects
esid: sec-reflect.get
features: [Reflect]
flags: []
---*/
const obj = { a: 1 };
assert.sameValue(Reflect.get(obj, "a"), 1);
assert.sameValue(Reflect.set(obj, "b", 2), true);
assert.sameValue(Reflect.has(obj, "b"), true);
assert.sameValue(Reflect.deleteProperty(obj, "a"), true);
assert.sameValue(Reflect.has(obj, "a"), false);
