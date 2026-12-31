/*---
description: instanceof walks the prototype chain of an object
esid: sec-instanceofoperator
features: [operators]
flags: []
---*/
function Base() {}
function Sub() {}
Sub.prototype = Object.create(Base.prototype);
Sub.prototype.constructor = Sub;
const s = new Sub();
assert.sameValue(s instanceof Sub, true);
assert.sameValue(s instanceof Base, true);
assert.sameValue(s instanceof Object, true);
assert.sameValue(s instanceof Array, false);
assert.sameValue(42 instanceof Number, false);
