/*---
description: Array.pop removes and returns last element
esid: sec-ecmascript-language-expressions
---*/
const a = [10, 20, 30]; assert.sameValue(a.pop(), 30); assert.sameValue(a.length, 2);
