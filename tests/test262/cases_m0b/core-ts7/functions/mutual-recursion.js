/*---
description: Mutually recursive function declarations invoke one another cleanly
esid: sec-function-definitions
features: [functions]
flags: []
---*/
function isEven(n) { return n === 0 ? true : isOdd(n - 1); }
function isOdd(n) { return n === 0 ? false : isEven(n - 1); }
assert.sameValue(isEven(10), true);
assert.sameValue(isOdd(10), false);
assert.sameValue(isOdd(9), true);
