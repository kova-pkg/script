/*---
description: Arithmetic identity and precedence matrix case 23
esid: sec-ecmascript-language-expressions
---*/
const a = -11, b = -2;
assert.sameValue(a + b, -13);
assert.sameValue(a - b, -9);
assert.sameValue(a * b, 22);
assert.sameValue((a + b) * (a - b), 117);
