/*---
description: Arithmetic identity and precedence matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const a = -10, b = 1;
assert.sameValue(a + b, -9);
assert.sameValue(a - b, -11);
assert.sameValue(a * b, -10);
assert.sameValue((a + b) * (a - b), 99);
