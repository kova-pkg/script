/*---
description: Promise.allSettled reports status and value/reason for every input promise
esid: sec-promise.allsettled
features: [Promise.allSettled]
flags: [async]
---*/
Promise.allSettled([Promise.resolve(1), Promise.reject("err")])
  .then((res) => {
    assert.sameValue(res.length, 2);
    assert.sameValue(res[0].status, "fulfilled");
    assert.sameValue(res[0].value, 1);
    assert.sameValue(res[1].status, "rejected");
    assert.sameValue(res[1].reason, "err");
    $DONE();
  }, $DONE);
