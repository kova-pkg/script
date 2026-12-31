/*---
description: Object.freeze marks an object frozen and blocks property additions and writes in strict mode
esid: sec-object.freeze
features: [Object.freeze]
flags: [onlyStrict]
---*/
const obj = { a: 1 };
assert.sameValue(Object.isFrozen(obj), false);
Object.freeze(obj);
assert.sameValue(Object.isFrozen(obj), true);
assert.throws(TypeError, () => { obj.a = 2; });
assert.throws(TypeError, () => { obj.b = 3; });
assert.sameValue(obj.a, 1);
