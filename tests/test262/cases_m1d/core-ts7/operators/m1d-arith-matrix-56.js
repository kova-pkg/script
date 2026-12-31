/*---
description: Arithmetic identity and precedence matrix case 56
esid: sec-ecmascript-language-expressions
---*/
const a = 20, b = 1;
assert.sameValue(a + b, 21);
assert.sameValue(a - b, 19);
assert.sameValue(a * b, 20);
assert.sameValue((a + b) * (a - b), 399);
