/*---
description: Set.add returns receiver for chaining
esid: sec-ecmascript-language-expressions
---*/
const s = new Set().add(1).add(2); assert.sameValue(s.size, 2);
