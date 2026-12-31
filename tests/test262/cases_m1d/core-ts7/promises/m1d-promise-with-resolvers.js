/*---
description: Promise.withResolvers resolves externally
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
const { promise, resolve } = Promise.withResolvers(); resolve(99); promise.then(v => { assert.sameValue(v, 99); $DONE(); });
