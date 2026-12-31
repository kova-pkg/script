/*---
description: Object.preventExtensions sets isExtensible to false and rejects new properties
esid: sec-object.preventextensions
features: [Object]
flags: [onlyStrict]
---*/
const obj = { x: 1 };
assert.sameValue(Object.isExtensible(obj), true);
Object.preventExtensions(obj);
assert.sameValue(Object.isExtensible(obj), false);
assert.throws(TypeError, () => { obj.y = 2; });
