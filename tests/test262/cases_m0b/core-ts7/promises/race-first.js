/*---
description: Promise.race settles with the first settled promise
esid: sec-promise.race
features: [Promise]
flags: [async]
---*/
Promise.race([Promise.resolve("first"), Promise.reject("second")])
  .then((v) => {
    assert.sameValue(v, "first");
    $DONE();
  }, $DONE);
