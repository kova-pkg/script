/*---
description: Promise.all preserves result ordering
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.all([Promise.resolve(1), 2, Promise.resolve(3)]).then(vs => { assert.sameValue(vs.join(","), "1,2,3"); $DONE(); });
