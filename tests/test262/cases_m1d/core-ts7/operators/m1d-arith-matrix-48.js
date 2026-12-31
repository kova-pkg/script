/*---
description: Arithmetic identity and precedence matrix case 48
esid: sec-ecmascript-language-expressions
---*/
const a = 14, b = -7;
assert.sameValue(a + b, 7);
assert.sameValue(a - b, 21);
assert.sameValue(a * b, -98);
assert.sameValue((a + b) * (a - b), 147);
