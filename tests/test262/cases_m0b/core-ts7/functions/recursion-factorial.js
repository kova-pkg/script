/*---
description: Recursive function computes factorial accurately
esid: sec-function-definitions
features: [functions]
flags: []
---*/
function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
}
assert.sameValue(fact(0), 1);
assert.sameValue(fact(6), 720);
