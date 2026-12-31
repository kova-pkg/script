/*---
description: Function.prototype.bind fixes this and prepends bound arguments permanently
esid: sec-function.prototype.bind
features: [Function]
flags: []
---*/
function format(sep, a, b) {
  return this.prefix + a + sep + b;
}
const bound = format.bind({ prefix: "[" }, "-");
assert.sameValue(bound("x", "y"), "[x-y");
assert.sameValue(bound.call({ prefix: "IGNORED" }, 1, 2), "[1-2");
