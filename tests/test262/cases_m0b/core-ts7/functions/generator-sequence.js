/*---
description: Generator function yields values lazily and terminates with done: true
esid: sec-generator-function-definitions
features: [generators]
flags: []
---*/
function* count(n) {
  for (let i = 1; i <= n; i++) yield i;
  return "end";
}
const g = count(3);
assert.sameValue(g.next().value, 1);
assert.sameValue(g.next().value, 2);
const third = g.next();
assert.sameValue(third.value, 3);
assert.sameValue(third.done, false);
const end = g.next();
assert.sameValue(end.value, "end");
assert.sameValue(end.done, true);
