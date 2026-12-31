/*---
description: Object.hasOwn distinguishes own properties from inherited ones
esid: sec-object.hasown
features: [Object.hasOwn]
flags: []
---*/
const proto = { inherited: true };
const obj = Object.create(proto);
obj.own = true;
assert.sameValue(Object.hasOwn(obj, "own"), true);
assert.sameValue(Object.hasOwn(obj, "inherited"), false);
assert.sameValue(Object.hasOwn(obj, "toString"), false);
