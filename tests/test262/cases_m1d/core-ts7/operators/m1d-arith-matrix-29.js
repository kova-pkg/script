/*---
description: Arithmetic identity and precedence matrix case 29
esid: sec-ecmascript-language-expressions
---*/
const a = -19, b = -16;
assert.sameValue(a + b, -35);
assert.sameValue(a - b, -3);
assert.sameValue(a * b, 304);
assert.sameValue((a + b) * (a - b), 105);
