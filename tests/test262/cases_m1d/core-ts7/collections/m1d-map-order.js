/*---
description: Map preserves insertion order
esid: sec-ecmascript-language-expressions
---*/
const m = new Map([["c", 3], ["a", 1], ["b", 2]]); assert.sameValue(Array.from(m.keys()).join(","), "c,a,b"); assert.sameValue(Array.from(m.values()).join(","), "3,1,2");
