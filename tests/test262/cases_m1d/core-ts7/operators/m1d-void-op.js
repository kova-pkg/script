/*---
description: void evaluates operand and returns undefined
esid: sec-ecmascript-language-expressions
---*/
let x = 0; assert.sameValue(void (x = 7), undefined); assert.sameValue(x, 7);
