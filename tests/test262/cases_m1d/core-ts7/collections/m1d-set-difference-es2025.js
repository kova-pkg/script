/*---
description: Set.prototype.difference
esid: sec-ecmascript-language-expressions
---*/
const a = new Set([1, 2, 3]); const b = new Set([2]); assert.sameValue(Array.from(a.difference(b)).sort().join(","), "1,3");
