/*---
description: Reflect.ownKeys returns string keys followed by symbol keys
esid: sec-reflect.ownkeys
features: [Reflect, Symbol]
flags: []
---*/
// kova-expected-gap: Reflect.ownKeys key ordering or symbol inclusion mismatch in x.script.ts
const s = Symbol("s");
const obj = { b: 1, 0: 2, [s]: 3 };
const keys = Reflect.ownKeys(obj);
assert.compareArray(keys, ["0", "b", s]);
