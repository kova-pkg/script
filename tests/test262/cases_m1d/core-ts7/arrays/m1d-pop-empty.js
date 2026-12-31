/*---
description: Array.pop on empty array returns undefined
esid: sec-ecmascript-language-expressions
---*/
const a = []; assert.sameValue(a.pop(), undefined); assert.sameValue(a.length, 0);
