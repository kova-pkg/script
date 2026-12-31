/*---
description: Rest parameter collects trailing arguments into a true Array instance
esid: sec-function-definitions
features: [rest-parameters]
flags: []
---*/
function sum(head, ...tail) {
  assert.sameValue(Array.isArray(tail), true);
  return tail.reduce((acc, n) => acc + n, head);
}
assert.sameValue(sum(1, 2, 3, 4), 10);
assert.sameValue(sum(5), 5);
