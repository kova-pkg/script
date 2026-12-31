/*---
description: Curried nested arrow functions retain independent partial arguments
esid: sec-arrow-function-definitions
features: [arrow-function, closures]
flags: []
---*/
const add3 = (a) => (b) => (c) => a + b + c;
const add10 = add3(10);
const add15 = add10(5);
const add17 = add10(7);
assert.sameValue(add15(1), 16);
assert.sameValue(add17(1), 18);
