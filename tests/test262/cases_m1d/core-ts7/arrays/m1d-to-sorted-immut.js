/*---
description: Array.toSorted returns new sorted array
esid: sec-ecmascript-language-expressions
---*/
const a = [3, 1, 2]; const b = a.toSorted((x, y) => x - y); assert.sameValue(a.join(","), "3,1,2"); assert.sameValue(b.join(","), "1,2,3");
