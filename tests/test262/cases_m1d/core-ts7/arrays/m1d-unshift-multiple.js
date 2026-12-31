/*---
description: Array.unshift prepends elements in order
esid: sec-ecmascript-language-expressions
---*/
const a = [3, 4]; assert.sameValue(a.unshift(1, 2), 4); assert.sameValue(a.join(","), "1,2,3,4");
