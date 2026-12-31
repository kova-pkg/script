/*---
description: Function declarations are hoisted and callable before their textual position
esid: sec-function-definitions
features: [functions]
flags: []
---*/
assert.sameValue(add(2, 3), 5);
function add(a, b) {
  return a + b;
}
