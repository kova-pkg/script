/*---
description: Arithmetic identity and precedence matrix case 42
esid: sec-ecmascript-language-expressions
---*/
const a = 22, b = 7;
assert.sameValue(a + b, 29);
assert.sameValue(a - b, 15);
assert.sameValue(a * b, 154);
assert.sameValue((a + b) * (a - b), 435);
