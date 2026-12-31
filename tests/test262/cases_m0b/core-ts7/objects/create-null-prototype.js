/*---
description: Object.create(null) creates a dictionary object without Object.prototype
esid: sec-object.create
features: [Object.create]
flags: []
---*/
const dict = Object.create(null);
dict.key = "val";
assert.sameValue(Object.getPrototypeOf(dict), null);
assert.sameValue(dict.toString, undefined);
assert.sameValue(Object.hasOwn(dict, "key"), true);
