/*---
description: Set delete and clear
esid: sec-ecmascript-language-expressions
---*/
const s = new Set([1, 2, 3]); assert.sameValue(s.delete(2), true); assert.sameValue(s.delete(2), false); assert.sameValue(s.size, 2); s.clear(); assert.sameValue(s.size, 0);
