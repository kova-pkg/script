/*---
description: do-while body always executes at least once even when condition is false
esid: sec-do-while-statement
features: [control-flow]
flags: []
---*/
let count = 0;
do {
  count++;
} while (false);
assert.sameValue(count, 1);
