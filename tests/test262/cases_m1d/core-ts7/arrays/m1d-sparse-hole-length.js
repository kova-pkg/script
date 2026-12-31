/*---
description: Sparse array preserves length and holes as undefined
esid: sec-ecmascript-language-expressions
---*/
const a = [1, , 3]; assert.sameValue(a.length, 3); assert.sameValue(a[1], undefined); assert.sameValue(a[2], 3);
