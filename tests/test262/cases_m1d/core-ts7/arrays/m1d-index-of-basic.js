/*---
description: Array.indexOf finds first match and respects fromIndex
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2, 3, 2, 1]; assert.sameValue(a.indexOf(2), 1); assert.sameValue(a.indexOf(2, 2), 3); assert.sameValue(a.indexOf(9), -1);
