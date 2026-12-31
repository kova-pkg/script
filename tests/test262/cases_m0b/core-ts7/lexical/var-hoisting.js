/*---
description: var declarations are hoisted to function scope with initial value undefined
esid: sec-variable-statement
features: [var]
flags: []
---*/
function check() {
  var before = x;
  var x = 42;
  return [before, x];
}
assert.compareArray(check(), [undefined, 42]);
