/*---
description: Arithmetic identity and precedence matrix case 11
esid: sec-ecmascript-language-expressions
---*/
const a = 5, b = -14;
assert.sameValue(a + b, -9);
assert.sameValue(a - b, 19);
assert.sameValue(a * b, -70);
assert.sameValue((a + b) * (a - b), -171);
