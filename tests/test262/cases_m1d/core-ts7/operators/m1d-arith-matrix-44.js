/*---
description: Arithmetic identity and precedence matrix case 44
esid: sec-ecmascript-language-expressions
---*/
const a = -14, b = -11;
assert.sameValue(a + b, -25);
assert.sameValue(a - b, -3);
assert.sameValue(a * b, 154);
assert.sameValue((a + b) * (a - b), 75);
