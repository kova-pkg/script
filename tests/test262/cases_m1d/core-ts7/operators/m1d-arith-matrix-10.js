/*---
description: Arithmetic identity and precedence matrix case 10
esid: sec-ecmascript-language-expressions
---*/
const a = -2, b = 15;
assert.sameValue(a + b, 13);
assert.sameValue(a - b, -17);
assert.sameValue(a * b, -30);
assert.sameValue((a + b) * (a - b), -221);
