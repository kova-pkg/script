/*---
description: Promise.prototype.catch intercepts rejection and allows downstream fulfillment
esid: sec-promise.prototype.catch
features: [Promise]
flags: [async]
---*/
Promise.reject(new Error("oops"))
  .then(() => "skipped")
  .catch((e) => "recovered:" + e.message)
  .then((v) => {
    assert.sameValue(v, "recovered:oops");
    $DONE();
  }, $DONE);
