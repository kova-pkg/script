/*---
description: Exponentiation operator is right-associative and binds tighter than multiplication
esid: sec-exp-operator
features: [exponentiation]
flags: []
---*/
assert.sameValue(2 ** 3 ** 2, 512);
assert.sameValue((2 ** 3) ** 2, 64);
assert.sameValue(3 * 2 ** 3, 24);
assert.sameValue(9 ** 0.5, 3);
assert.sameValue(0 ** 0, 1);
