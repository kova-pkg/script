/*---
description: Set.prototype.symmetricDifference
esid: sec-ecmascript-language-expressions
---*/
const a = new Set([1, 2]); const b = new Set([2, 3]); assert.sameValue(Array.from(a.symmetricDifference(b)).sort().join(","), "1,3");
