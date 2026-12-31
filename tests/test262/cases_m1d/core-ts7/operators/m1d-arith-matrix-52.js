/*---
description: Arithmetic identity and precedence matrix case 52
esid: sec-ecmascript-language-expressions
---*/
const a = -8, b = -3;
assert.sameValue(a + b, -11);
assert.sameValue(a - b, -5);
assert.sameValue(a * b, 24);
assert.sameValue((a + b) * (a - b), 55);
