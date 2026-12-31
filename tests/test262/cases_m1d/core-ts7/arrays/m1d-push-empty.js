/*---
description: Array.push with no args returns current length
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2]; assert.sameValue(a.push(), 2); assert.sameValue(a.length, 2);
