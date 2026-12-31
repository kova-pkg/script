/*---
description: Math.imul performs 32-bit signed two's-complement integer multiplication
esid: sec-math.imul
features: [Math]
flags: []
---*/
assert.sameValue(Math.imul(2, 4), 8);
assert.sameValue(Math.imul(-1, 8), -8);
assert.sameValue(Math.imul(0xffffffff, 5), -5);
assert.sameValue(Math.imul(0x7fffffff, 2), -2);
