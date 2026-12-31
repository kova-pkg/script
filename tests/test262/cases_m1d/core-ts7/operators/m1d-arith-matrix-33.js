/*---
description: Arithmetic identity and precedence matrix case 33
esid: sec-ecmascript-language-expressions
---*/
const a = 9, b = -12;
assert.sameValue(a + b, -3);
assert.sameValue(a - b, 21);
assert.sameValue(a * b, -108);
assert.sameValue((a + b) * (a - b), -63);
