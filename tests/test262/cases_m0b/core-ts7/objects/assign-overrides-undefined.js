/*---
description: Object.assign copies properties whose value is explicitly undefined
esid: sec-object.assign
features: [Object.assign]
flags: []
---*/
const target = { a: 1 };
Object.assign(target, { a: undefined });
assert.sameValue(Object.hasOwn(target, "a"), true);
assert.sameValue(target.a, undefined);
