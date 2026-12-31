/*---
description: Object.defineProperty defines non-writable and non-enumerable properties
esid: sec-object.defineproperty
features: [Object.defineProperty]
flags: [onlyStrict]
---*/
const obj = {};
Object.defineProperty(obj, "hidden", { value: 42, writable: false, enumerable: false });
assert.sameValue(obj.hidden, 42);
assert.compareArray(Object.keys(obj), []);
assert.throws(TypeError, () => { obj.hidden = 99; });
