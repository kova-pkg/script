/*---
description: Math.clz32 counts leading zero bits in the 32-bit unsigned representation
esid: sec-math.clz32
features: [Math]
flags: []
---*/
assert.sameValue(Math.clz32(0), 32);
assert.sameValue(Math.clz32(1), 31);
assert.sameValue(Math.clz32(1000), 22);
assert.sameValue(Math.clz32(-1), 0);
