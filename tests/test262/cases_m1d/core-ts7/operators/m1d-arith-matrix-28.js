/*---
description: Arithmetic identity and precedence matrix case 28
esid: sec-ecmascript-language-expressions
---*/
const a = 24, b = 13;
assert.sameValue(a + b, 37);
assert.sameValue(a - b, 11);
assert.sameValue(a * b, 312);
assert.sameValue((a + b) * (a - b), 407);
