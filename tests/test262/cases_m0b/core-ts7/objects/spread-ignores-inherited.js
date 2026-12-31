/*---
description: Object spread copies only own enumerable properties and ignores prototype properties
esid: sec-object-initializer
features: [object-spread]
flags: []
---*/
const proto = { inherited: 1 };
const src = Object.create(proto);
src.own = 2;
const copy = { ...src };
assert.sameValue(copy.own, 2);
assert.sameValue(Object.hasOwn(copy, "inherited"), false);
