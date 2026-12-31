/*---
description: Arithmetic identity and precedence matrix case 13
esid: sec-ecmascript-language-expressions
---*/
const a = 19, b = 8;
assert.sameValue(a + b, 27);
assert.sameValue(a - b, 11);
assert.sameValue(a * b, 152);
assert.sameValue((a + b) * (a - b), 297);
