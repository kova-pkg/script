/*---
description: var declaration matching a parameter name preserves the argument value until reassigned
esid: sec-functiondeclarationinstantiation
features: [var]
flags: []
---*/
function f(a) {
  var a;
  var before = a;
  var a = 99;
  return [before, a];
}
assert.compareArray(f(7), [7, 99]);
