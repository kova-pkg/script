/*---
description: Arithmetic identity and precedence matrix case 54
esid: sec-ecmascript-language-expressions
---*/
const a = 6, b = 19;
assert.sameValue(a + b, 25);
assert.sameValue(a - b, -13);
assert.sameValue(a * b, 114);
assert.sameValue((a + b) * (a - b), -325);
