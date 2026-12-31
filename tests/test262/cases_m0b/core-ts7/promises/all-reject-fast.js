/*---
description: Promise.all rejects with the first rejection reason
esid: sec-promise.all
features: [Promise]
flags: [async]
---*/
Promise.all([Promise.resolve(1), Promise.reject("boom"), Promise.reject("later")])
  .then(
    () => $DONE(new Error("expected rejection")),
    (reason) => {
      assert.sameValue(reason, "boom");
      $DONE();
    }
  );
