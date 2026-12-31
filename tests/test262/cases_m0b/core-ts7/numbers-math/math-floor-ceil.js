/*---
description: Math.floor and Math.ceil round toward -Infinity and +Infinity respectively
esid: sec-math.floor
features: [Math]
flags: []
---*/
assert.sameValue(Math.floor(2.9), 2);
assert.sameValue(Math.floor(-2.1), -3);
assert.sameValue(Math.ceil(2.1), 3);
assert.sameValue(Math.ceil(-2.9), -2);
assert.sameValue(Math.floor(-0), -0);
