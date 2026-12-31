/*---
description: Optional chaining element access
esid: sec-ecmascript-language-expressions
---*/
const arr = [10, 20]; const n = null; assert.sameValue(arr?.[1], 20); assert.sameValue(n?.[0], undefined);
