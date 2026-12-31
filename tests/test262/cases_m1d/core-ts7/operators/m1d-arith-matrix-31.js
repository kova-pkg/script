/*---
description: Arithmetic identity and precedence matrix case 31
esid: sec-ecmascript-language-expressions
---*/
const a = -5, b = 6;
assert.sameValue(a + b, 1);
assert.sameValue(a - b, -11);
assert.sameValue(a * b, -30);
assert.sameValue((a + b) * (a - b), -11);
