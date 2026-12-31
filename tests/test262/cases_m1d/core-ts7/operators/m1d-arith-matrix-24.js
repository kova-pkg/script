/*---
description: Arithmetic identity and precedence matrix case 24
esid: sec-ecmascript-language-expressions
---*/
const a = -4, b = 9;
assert.sameValue(a + b, 5);
assert.sameValue(a - b, -13);
assert.sameValue(a * b, -36);
assert.sameValue((a + b) * (a - b), -65);
