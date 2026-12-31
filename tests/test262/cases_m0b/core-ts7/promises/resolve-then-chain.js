/*---
description: Promise.then chains transform fulfillment values and flatten nested Promises
esid: sec-promise.prototype.then
features: [Promise]
flags: [async]
---*/
Promise.resolve(2)
  .then((v) => v + 3)
  .then((v) => Promise.resolve(v * 4))
  .then((v) => {
    assert.sameValue(v, 20);
    $DONE();
  }, $DONE);
