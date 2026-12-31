/*---
description: Promise.all preserves input array order regardless of resolution order
esid: sec-promise.all
features: [Promise]
flags: [async]
---*/
Promise.all([Promise.resolve("a"), 42, Promise.resolve("c")])
  .then((vals) => {
    assert.compareArray(vals, ["a", 42, "c"]);
    $DONE();
  }, $DONE);
