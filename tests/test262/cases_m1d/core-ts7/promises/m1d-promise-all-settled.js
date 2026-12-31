/*---
description: Promise.allSettled collects fulfilled and rejected
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.allSettled([Promise.resolve(1), Promise.reject("x")]).then(r => { assert.sameValue(r[0].status, "fulfilled"); assert.sameValue(r[0].value, 1); assert.sameValue(r[1].status, "rejected"); assert.sameValue(r[1].reason, "x"); $DONE(); });
