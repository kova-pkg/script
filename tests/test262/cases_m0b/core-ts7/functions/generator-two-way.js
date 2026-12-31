/*---
description: Generator receives values sent via next(value)
esid: sec-generator-function-definitions
features: [generators]
flags: []
---*/
function* accumulator() {
  let total = 0;
  while (true) {
    const delta = yield total;
    if (delta === undefined) break;
    total += delta;
  }
  return total;
}
const g = accumulator();
assert.sameValue(g.next().value, 0);
assert.sameValue(g.next(5).value, 5);
assert.sameValue(g.next(7).value, 12);
const done = g.next();
assert.sameValue(done.value, 12);
assert.sameValue(done.done, true);
