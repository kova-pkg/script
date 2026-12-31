/*---
description: Promise.finally runs and preserves fulfilled value
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
let ran = false; Promise.resolve(7).finally(() => { ran = true; }).then(v => { assert.sameValue(ran, true); assert.sameValue(v, 7); $DONE(); });
