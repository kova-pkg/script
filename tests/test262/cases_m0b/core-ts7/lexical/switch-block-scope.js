/*---
description: let bindings inside a switch block are shared across case clauses
esid: sec-switch-statement
features: [let]
flags: []
---*/
function run(n) {
  switch (n) {
    case 1:
      let v = 10;
      return v + 1;
    case 2:
      return 20;
    default:
      return -1;
  }
}
assert.sameValue(run(1), 11);
assert.sameValue(run(2), 20);
assert.sameValue(run(9), -1);
