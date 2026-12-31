/*---
description: Promise.reject caught by .catch
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.reject("err").catch(e => { assert.sameValue(e, "err"); $DONE(); });
