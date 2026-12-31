/*---
description: Promise.try wraps synchronous return and throw
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.try(() => 42).then(v => { assert.sameValue(v, 42); return Promise.try(() => { throw "boom"; }); }).catch(e => { assert.sameValue(e, "boom"); $DONE(); });
