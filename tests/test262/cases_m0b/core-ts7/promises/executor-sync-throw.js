/*---
description: Synchronous throw inside new Promise executor converts into a rejection
esid: sec-promise-executor
features: [Promise]
flags: [async]
---*/
const order = [];
const p = new Promise(() => {
  order.push("exec");
  throw new TypeError("sync-boom");
});
order.push("after-ctor");
p.then(
  () => $DONE(new Error("expected rejection")),
  (e) => {
    assert.compareArray(order, ["exec", "after-ctor"]);
    assert.sameValue(e.name, "TypeError");
    assert.sameValue(e.message, "sync-boom");
    $DONE();
  }
);
