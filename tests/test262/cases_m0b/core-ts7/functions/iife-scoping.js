/*---
description: Immediately invoked function expressions isolate internal var bindings
esid: sec-function-definitions
features: [functions]
flags: []
---*/
var outer = 1;
const result = (function (x) {
  var outer = x * 2;
  return outer + 1;
})(5);
assert.sameValue(result, 11);
assert.sameValue(outer, 1);
