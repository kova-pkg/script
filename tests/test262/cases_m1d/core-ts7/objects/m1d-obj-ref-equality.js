/*---
description: Objects compare by reference identity
esid: sec-ecmascript-language-expressions
---*/
const a = { x: 1 }; const b = a; const c = { x: 1 }; assert.sameValue(a === b, true); assert.sameValue(a === c, false);
