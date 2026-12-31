/*---
description: Set.prototype.isSubsetOf and isSupersetOf
esid: sec-ecmascript-language-expressions
---*/
const a = new Set([1, 2]); const b = new Set([1, 2, 3]); assert.sameValue(a.isSubsetOf(b), true); assert.sameValue(b.isSupersetOf(a), true); assert.sameValue(b.isSubsetOf(a), false);
