/*---
description: Reading missing dynamic properties returns undefined cleanly
esid: sec-ecmascript-language-expressions
---*/
const o = { a: 1 }; for (let i = 0; i < 50; i++) { assert.sameValue(o["miss_" + i], undefined); } assert.sameValue(o.a, 1);
