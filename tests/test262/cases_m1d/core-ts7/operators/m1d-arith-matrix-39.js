/*---
description: Arithmetic identity and precedence matrix case 39
esid: sec-ecmascript-language-expressions
---*/
const a = 1, b = 14;
assert.sameValue(a + b, 15);
assert.sameValue(a - b, -13);
assert.sameValue(a * b, 14);
assert.sameValue((a + b) * (a - b), -195);
