/*---
description: Array.lastIndexOf searches backwards
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2, 3, 2, 1]; assert.sameValue(a.lastIndexOf(2), 3); assert.sameValue(a.lastIndexOf(2, 2), 1); assert.sameValue(a.lastIndexOf(9), -1);
