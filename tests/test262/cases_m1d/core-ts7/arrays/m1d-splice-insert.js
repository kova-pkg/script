/*---
description: Array.splice inserts elements without deletion
esid: sec-ecmascript-language-expressions
---*/
const a = [1,4]; assert.sameValue(a.splice(1, 0, 2, 3).length, 0); assert.sameValue(a.join(","), "1,2,3,4");
