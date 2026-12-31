/*---
description: Arithmetic identity and precedence matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const a = -15, b = -4;
assert.sameValue(a + b, -19);
assert.sameValue(a - b, -11);
assert.sameValue(a * b, 60);
assert.sameValue((a + b) * (a - b), 209);
