/*---
description: Set.prototype.isDisjointFrom
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(new Set([1, 2]).isDisjointFrom(new Set([3, 4])), true); assert.sameValue(new Set([1, 2]).isDisjointFrom(new Set([2, 3])), false);
