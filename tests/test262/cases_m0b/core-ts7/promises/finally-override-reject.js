/*---
description: A rejection thrown inside finally overrides the original fulfillment
esid: sec-promise.prototype.finally
features: [Promise.prototype.finally]
flags: [async]
---*/
Promise.resolve("ok")
  .finally(() => { throw new Error("cleanup-fail"); })
  .then(
    () => $DONE(new Error("expected rejection")),
    (e) => {
      assert.sameValue(e.message, "cleanup-fail");
      $DONE();
    }
  );
