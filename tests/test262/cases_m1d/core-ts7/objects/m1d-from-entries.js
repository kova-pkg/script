/*---
description: Object.fromEntries constructs object from pairs
esid: sec-ecmascript-language-expressions
---*/
const o = Object.fromEntries([["a", 1], ["b", 2]]); assert.sameValue(o.a, 1); assert.sameValue(o.b, 2);
