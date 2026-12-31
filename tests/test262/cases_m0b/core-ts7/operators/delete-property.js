/*---
description: delete removes configurable own properties and leaves inherited properties intact
esid: sec-delete-operator
features: [operators]
flags: []
---*/
const proto = { x: 1 };
const obj = Object.create(proto);
obj.x = 2;
obj.y = 3;
assert.sameValue(obj.x, 2);
assert.sameValue(delete obj.x, true);
assert.sameValue(obj.x, 1);
assert.sameValue(delete obj.y, true);
assert.sameValue("y" in obj, false);
