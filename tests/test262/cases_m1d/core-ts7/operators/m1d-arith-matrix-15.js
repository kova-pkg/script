/*---
description: Arithmetic identity and precedence matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const a = -17, b = -10;
assert.sameValue(a + b, -27);
assert.sameValue(a - b, -7);
assert.sameValue(a * b, 170);
assert.sameValue((a + b) * (a - b), 189);
