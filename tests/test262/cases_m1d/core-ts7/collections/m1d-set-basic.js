/*---
description: Set add/has/size deduplicates
esid: sec-ecmascript-language-expressions
---*/
const s = new Set([1, 2, 2, 3, 1]); assert.sameValue(s.size, 3); assert.sameValue(s.has(2), true); assert.sameValue(s.has(9), false);
