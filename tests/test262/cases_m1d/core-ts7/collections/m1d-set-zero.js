/*---
description: Set treats -0 and +0 as equal
esid: sec-ecmascript-language-expressions
---*/
const s = new Set([-0, +0]); assert.sameValue(s.size, 1); assert.sameValue(s.has(0), true);
