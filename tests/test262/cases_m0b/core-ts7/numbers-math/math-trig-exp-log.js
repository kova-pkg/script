/*---
description: Math transcendental functions satisfy core analytical identities
esid: sec-math.sin
features: [Math]
flags: []
---*/
assert.sameValue(Math.sin(0), 0);
assert.sameValue(Math.cos(0), 1);
assert.sameValue(Math.tan(0), 0);
assert.sameValue(Math.exp(0), 1);
assert.sameValue(Math.log(1), 0);
assert.sameValue(Math.log(0), -Infinity);
