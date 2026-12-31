/*---
description: Object literals support shorthand properties, methods, and computed keys
esid: sec-object-initializer
features: [object-literal]
flags: []
---*/
const x = 10;
const key = "dyn";
const obj = {
  x,
  [key + "Key"]: 20,
  sum() { return this.x + this.dynKey; },
};
assert.sameValue(obj.x, 10);
assert.sameValue(obj.dynKey, 20);
assert.sameValue(obj.sum(), 30);
