/*---
description: Arithmetic identity and precedence matrix case 40
esid: sec-ecmascript-language-expressions
---*/
const a = 8, b = -15;
assert.sameValue(a + b, -7);
assert.sameValue(a - b, 23);
assert.sameValue(a * b, -120);
assert.sameValue((a + b) * (a - b), -161);
