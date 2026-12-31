/*---
description: Promise.all rejects on first rejection
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.all([Promise.resolve(1), Promise.reject("bad")]).catch(e => { assert.sameValue(e, "bad"); $DONE(); });
