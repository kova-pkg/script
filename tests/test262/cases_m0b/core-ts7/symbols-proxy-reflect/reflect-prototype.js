/*---
description: Reflect.getPrototypeOf and setPrototypeOf read and change prototypes
esid: sec-reflect.setprototypeof
features: [Reflect]
flags: []
---*/
const proto = { x: 42 };
const obj = {};
assert.sameValue(Reflect.setPrototypeOf(obj, proto), true);
assert.sameValue(Reflect.getPrototypeOf(obj), proto);
assert.sameValue(obj.x, 42);
