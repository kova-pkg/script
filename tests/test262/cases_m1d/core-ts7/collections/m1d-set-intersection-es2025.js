/*---
description: Set.prototype.intersection
esid: sec-ecmascript-language-expressions
---*/
const a = new Set([1, 2, 3]); const b = new Set([2, 3, 4]); assert.sameValue(Array.from(a.intersection(b)).sort().join(","), "2,3");
