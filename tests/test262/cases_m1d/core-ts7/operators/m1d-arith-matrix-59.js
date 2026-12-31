/*---
description: Arithmetic identity and precedence matrix case 59
esid: sec-ecmascript-language-expressions
---*/
const a = -9, b = -6;
assert.sameValue(a + b, -15);
assert.sameValue(a - b, -3);
assert.sameValue(a * b, 54);
assert.sameValue((a + b) * (a - b), 45);
