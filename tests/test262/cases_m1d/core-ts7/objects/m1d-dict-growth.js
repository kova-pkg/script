/*---
description: Object handles many dynamically added properties
esid: sec-ecmascript-language-expressions
---*/
const o = {}; for (let i = 0; i < 100; i++) { o["p" + i] = i; } assert.sameValue(o.p0, 0); assert.sameValue(o.p99, 99); assert.sameValue(Object.keys(o).length, 100);
