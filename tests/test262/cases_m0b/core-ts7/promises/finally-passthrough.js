/*---
description: Promise.prototype.finally runs cleanup while preserving fulfillment value
esid: sec-promise.prototype.finally
features: [Promise.prototype.finally]
flags: [async]
---*/
let cleaned = false;
Promise.resolve(42)
  .finally(() => { cleaned = true; return 999; })
  .then((v) => {
    assert.sameValue(cleaned, true);
    assert.sameValue(v, 42);
    $DONE();
  }, $DONE);
