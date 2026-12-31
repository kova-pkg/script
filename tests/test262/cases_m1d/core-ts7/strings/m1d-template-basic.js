/*---
description: Template literal interpolates expressions
esid: sec-ecmascript-language-expressions
---*/
const a = 3, b = 4; assert.sameValue(`${a} + ${b} = ${a + b}`, "3 + 4 = 7");
