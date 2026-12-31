/*---
description: Prefix and postfix increment/decrement
esid: sec-ecmascript-language-expressions
---*/
let x = 5; assert.sameValue(x++, 5); assert.sameValue(x, 6); assert.sameValue(++x, 7); assert.sameValue(x--, 7); assert.sameValue(--x, 5);
