/*---
description: Arithmetic identity and precedence matrix case 9
esid: sec-ecmascript-language-expressions
---*/
const a = -9, b = 4;
assert.sameValue(a + b, -5);
assert.sameValue(a - b, -13);
assert.sameValue(a * b, -36);
assert.sameValue((a + b) * (a - b), 65);
