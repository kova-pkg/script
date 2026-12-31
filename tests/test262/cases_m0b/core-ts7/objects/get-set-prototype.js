/*---
description: Object.getPrototypeOf and setPrototypeOf inspect and update inheritance chains
esid: sec-object.setprototypeof
features: [Object]
flags: []
---*/
const proto = { greet() { return "hi"; } };
const obj = {};
assert.sameValue(obj.greet, undefined);
Object.setPrototypeOf(obj, proto);
assert.sameValue(Object.getPrototypeOf(obj), proto);
assert.sameValue(obj.greet(), "hi");
