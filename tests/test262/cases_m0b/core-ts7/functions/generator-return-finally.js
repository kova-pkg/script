/*---
description: Calling return() on a suspended generator runs finally blocks and closes it
esid: sec-generator.prototype.return
features: [generators]
flags: []
---*/
const events = [];
function* gen() {
  try {
    events.push("start");
    yield 1;
    events.push("unreachable");
  } finally {
    events.push("finally");
  }
}
const g = gen();
assert.sameValue(g.next().value, 1);
const ret = g.return(99);
assert.sameValue(ret.value, 99);
assert.sameValue(ret.done, true);
assert.sameValue(g.next().done, true);
assert.compareArray(events, ["start", "finally"]);
