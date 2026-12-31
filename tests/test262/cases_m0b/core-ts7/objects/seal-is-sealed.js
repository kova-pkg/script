/*---
description: Object.seal prevents adding new properties while allowing updates to existing ones
esid: sec-object.seal
features: [Object.seal]
flags: [onlyStrict]
---*/
const obj = { a: 1 };
assert.sameValue(Object.isSealed(obj), false);
Object.seal(obj);
assert.sameValue(Object.isSealed(obj), true);
obj.a = 2;
assert.sameValue(obj.a, 2);
assert.throws(TypeError, () => { obj.b = 3; });
