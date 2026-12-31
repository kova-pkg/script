/*---
description: Arithmetic identity and precedence matrix case 21
esid: sec-ecmascript-language-expressions
---*/
const a = -25, b = 16;
assert.sameValue(a + b, -9);
assert.sameValue(a - b, -41);
assert.sameValue(a * b, -400);
assert.sameValue((a + b) * (a - b), 369);
