/*---
description: Multiple closures sharing a lexical environment observe updates to mutable bindings
esid: sec-function-definitions
features: [closures]
flags: []
---*/
function makeCounter(start) {
  let value = start;
  return {
    inc() { value++; return value; },
    dec() { value--; return value; },
    get() { return value; },
  };
}
const c = makeCounter(10);
assert.sameValue(c.inc(), 11);
assert.sameValue(c.inc(), 12);
assert.sameValue(c.dec(), 11);
assert.sameValue(c.get(), 11);
