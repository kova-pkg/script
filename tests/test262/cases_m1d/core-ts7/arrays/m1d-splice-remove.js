/*---
description: Array.splice removes elements and returns deleted
esid: sec-ecmascript-language-expressions
---*/
const a = [1,2,3,4,5]; const d = a.splice(1, 2); assert.sameValue(d.join(","), "2,3"); assert.sameValue(a.join(","), "1,4,5");
