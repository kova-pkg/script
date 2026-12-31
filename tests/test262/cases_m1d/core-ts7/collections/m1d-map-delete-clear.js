/*---
description: Map delete and clear update size
esid: sec-ecmascript-language-expressions
---*/
const m = new Map([["a", 1], ["b", 2]]); assert.sameValue(m.delete("a"), true); assert.sameValue(m.delete("a"), false); assert.sameValue(m.size, 1); m.clear(); assert.sameValue(m.size, 0);
