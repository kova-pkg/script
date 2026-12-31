/*---
description: Set.prototype.union
esid: sec-ecmascript-language-expressions
---*/
const a = new Set([1, 2]); const b = new Set([2, 3]); assert.sameValue(Array.from(a.union(b)).sort().join(","), "1,2,3");
