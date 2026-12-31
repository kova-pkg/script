/*---
description: Set treats NaN as equal to NaN
esid: sec-ecmascript-language-expressions
---*/
const s = new Set([NaN, NaN]); assert.sameValue(s.size, 1); assert.sameValue(s.has(NaN), true);
