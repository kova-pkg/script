/*---
description: Map.set returns receiver for chaining
esid: sec-ecmascript-language-expressions
---*/
const m = new Map().set("a", 1).set("b", 2); assert.sameValue(m.size, 2);
