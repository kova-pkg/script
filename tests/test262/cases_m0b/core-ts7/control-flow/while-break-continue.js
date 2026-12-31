/*---
description: while loop supports continue skipping body remainder and break exiting early
esid: sec-while-statement
features: [control-flow]
flags: []
---*/
let i = 0;
const collected = [];
while (i < 10) {
  i++;
  if (i % 2 === 0) continue;
  if (i > 7) break;
  collected.push(i);
}
assert.compareArray(collected, [1, 3, 5, 7]);
