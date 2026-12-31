/*---
description: Promise.resolve chains values via then
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.resolve(10).then(x => x * 4).then(x => x + 2).then(v => { assert.sameValue(v, 42); $DONE(); });
