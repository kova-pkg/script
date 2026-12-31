/*---
description: Array.shift removes and returns first element
esid: sec-ecmascript-language-expressions
---*/
const a = [5, 6, 7]; assert.sameValue(a.shift(), 5); assert.sameValue(a.join(","), "6,7");
