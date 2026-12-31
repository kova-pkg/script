/*---
description: Arithmetic identity and precedence matrix case 37
esid: sec-ecmascript-language-expressions
---*/
const a = -13, b = -8;
assert.sameValue(a + b, -21);
assert.sameValue(a - b, -5);
assert.sameValue(a * b, 104);
assert.sameValue((a + b) * (a - b), 105);
