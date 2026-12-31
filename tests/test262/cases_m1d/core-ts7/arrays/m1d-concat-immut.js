/*---
description: Array.concat does not mutate receiver
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2]; const b = a.concat([3]); assert.sameValue(a.length, 2); assert.sameValue(b.length, 3);
