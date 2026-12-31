/*---
description: Arithmetic identity and precedence matrix case 34
esid: sec-ecmascript-language-expressions
---*/
const a = 16, b = -1;
assert.sameValue(a + b, 15);
assert.sameValue(a - b, 17);
assert.sameValue(a * b, -16);
assert.sameValue((a + b) * (a - b), 255);
