/*---
description: Promise.race settles with first settled promise
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
Promise.race([Promise.resolve("win"), Promise.resolve("lose")]).then(v => { assert.sameValue(v, "win"); $DONE(); });
