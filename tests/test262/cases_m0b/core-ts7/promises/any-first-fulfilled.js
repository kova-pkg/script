/*---
description: Promise.any fulfills with the first fulfilled value ignoring earlier rejections
esid: sec-promise.any
features: [Promise.any]
flags: [async]
---*/
Promise.any([Promise.reject("e1"), Promise.resolve("winner"), Promise.resolve("late")])
  .then((v) => {
    assert.sameValue(v, "winner");
    $DONE();
  }, $DONE);
