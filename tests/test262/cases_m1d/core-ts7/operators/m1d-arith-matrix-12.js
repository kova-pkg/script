/*---
description: Arithmetic identity and precedence matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const a = 12, b = -3;
assert.sameValue(a + b, 9);
assert.sameValue(a - b, 15);
assert.sameValue(a * b, -36);
assert.sameValue((a + b) * (a - b), 135);
