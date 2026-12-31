/*---
description: switch default clause runs only if no case matches regardless of textual position
esid: sec-switch-statement
features: [control-flow]
flags: []
---*/
function pick(v) {
  switch (v) {
    case 1: return "one";
    default: return "other";
    case 2: return "two";
  }
}
assert.sameValue(pick(1), "one");
assert.sameValue(pick(2), "two");
assert.sameValue(pick(3), "other");
