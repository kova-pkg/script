/*---
description: Arithmetic identity and precedence matrix case 36
esid: sec-ecmascript-language-expressions
---*/
const a = -20, b = -19;
assert.sameValue(a + b, -39);
assert.sameValue(a - b, -1);
assert.sameValue(a * b, 380);
assert.sameValue((a + b) * (a - b), 39);
