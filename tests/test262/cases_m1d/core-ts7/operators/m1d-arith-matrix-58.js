/*---
description: Arithmetic identity and precedence matrix case 58
esid: sec-ecmascript-language-expressions
---*/
const a = -16, b = -17;
assert.sameValue(a + b, -33);
assert.sameValue(a - b, 1);
assert.sameValue(a * b, 272);
assert.sameValue((a + b) * (a - b), -33);
