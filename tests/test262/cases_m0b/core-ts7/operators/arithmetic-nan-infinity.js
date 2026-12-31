/*---
description: Arithmetic with NaN and Infinity follows IEEE-754 rules
esid: sec-applying-the-additive-operators-to-numbers
features: [Number]
flags: []
---*/
assert.sameValue(NaN + 1, NaN);
assert.sameValue(Infinity - Infinity, NaN);
assert.sameValue(Infinity * 0, NaN);
assert.sameValue(0 / 0, NaN);
assert.sameValue(Infinity + 1, Infinity);
assert.sameValue(-Infinity + 1, -Infinity);
