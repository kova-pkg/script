/*---
description: Object.assign merges multiple sources, skips null/undefined, and returns target
esid: sec-object.assign
features: [Object.assign]
flags: []
---*/
const target = { a: 1 };
const ret = Object.assign(target, null, { b: 2 }, undefined, { a: 10, c: 3 });
assert.sameValue(ret, target);
assert.sameValue(target.a, 10);
assert.sameValue(target.b, 2);
assert.sameValue(target.c, 3);
