/*---
description: Promise.any fulfills with first fulfilled
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.any([Promise.reject(1), Promise.resolve(42)]).then(v => { assert.sameValue(v, 42); $DONE(); });
