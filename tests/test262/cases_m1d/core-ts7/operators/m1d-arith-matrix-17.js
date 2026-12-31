/*---
description: Arithmetic identity and precedence matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const a = -3, b = 12;
assert.sameValue(a + b, 9);
assert.sameValue(a - b, -15);
assert.sameValue(a * b, -36);
assert.sameValue((a + b) * (a - b), -135);
