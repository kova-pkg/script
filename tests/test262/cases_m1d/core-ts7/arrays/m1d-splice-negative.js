/*---
description: Array.splice negative start
esid: sec-ecmascript-language-expressions
---*/
const a = [1,2,3,4]; const d = a.splice(-2, 1); assert.sameValue(d.join(","), "3"); assert.sameValue(a.join(","), "1,2,4");
