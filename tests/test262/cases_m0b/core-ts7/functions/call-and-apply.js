/*---
description: Function.prototype.call and apply invoke functions with explicit this and arguments
esid: sec-function.prototype.call
features: [Function]
flags: []
---*/
function combine(a, b, c) {
  return this.offset + a + b + c;
}
const ctx = { offset: 100 };
assert.sameValue(combine.call(ctx, 1, 2, 3), 106);
assert.sameValue(combine.apply(ctx, [10, 20, 30]), 160);
