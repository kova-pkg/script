/*---
description: Calling throw() on a suspended generator injects the exception at yield
esid: sec-generator.prototype.throw
features: [generators]
flags: []
---*/
function* gen() {
  try {
    yield "ready";
  } catch (e) {
    yield "caught:" + e.message;
  }
}
const g = gen();
assert.sameValue(g.next().value, "ready");
assert.sameValue(g.throw(new Error("zap")).value, "caught:zap");
assert.sameValue(g.next().done, true);
