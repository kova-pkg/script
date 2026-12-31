/*---
description: Optional chaining short-circuits on nullish
esid: sec-ecmascript-language-expressions
---*/
const a = null; const b = { x: { y: 42 } }; assert.sameValue(a?.x?.y, undefined); assert.sameValue(b?.x?.y, 42);
