/*---
description: for statement allows omitting initializer, test, and update expressions
esid: sec-for-statement
features: [control-flow]
flags: []
---*/
let sum = 0;
let i = 1;
for (;;) {
  if (i > 5) break;
  sum += i;
  i++;
}
assert.sameValue(sum, 15);
