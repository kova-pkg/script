/*---
description: Default parameters evaluate left-to-right only for undefined arguments
esid: sec-function-definitions
features: [default-parameters]
flags: []
---*/
function calc(a = 2, b = a * 3, c = a + b) {
  return [a, b, c];
}
assert.compareArray(calc(), [2, 6, 8]);
assert.compareArray(calc(undefined, 5), [2, 5, 7]);
assert.compareArray(calc(null, 5), [null, 5, 5]);
