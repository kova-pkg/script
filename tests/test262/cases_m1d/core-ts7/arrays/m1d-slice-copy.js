/*---
description: Array.slice with no args makes shallow copy
esid: sec-ecmascript-language-expressions
---*/
const a = [1,2]; const b = a.slice(); b.push(3); assert.sameValue(a.length, 2); assert.sameValue(b.length, 3);
