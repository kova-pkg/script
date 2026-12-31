/*---
description: Array.push appends multiple elements and returns new length
esid: sec-ecmascript-language-expressions
---*/
const a = [1]; assert.sameValue(a.push(2, 3, 4), 4); assert.sameValue(a.join(","), "1,2,3,4");
