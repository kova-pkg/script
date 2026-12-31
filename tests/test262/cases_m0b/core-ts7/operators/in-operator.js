/*---
description: in operator checks both own and inherited properties including arrays
esid: sec-relational-operators
features: [operators]
flags: []
---*/
const proto = { inherited: 1 };
const obj = Object.create(proto);
obj.own = 2;
assert.sameValue("own" in obj, true);
assert.sameValue("inherited" in obj, true);
assert.sameValue("missing" in obj, false);
assert.sameValue(0 in [10, 20], true);
assert.sameValue(2 in [10, 20], false);
assert.sameValue("length" in [10, 20], true);
