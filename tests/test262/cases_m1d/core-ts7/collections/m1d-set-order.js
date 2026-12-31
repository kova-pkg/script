/*---
description: Set preserves insertion order
esid: sec-ecmascript-language-expressions
---*/
const s = new Set([3, 1, 2, 1]); assert.sameValue(Array.from(s).join(","), "3,1,2");
