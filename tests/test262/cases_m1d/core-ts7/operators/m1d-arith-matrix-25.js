/*---
description: Arithmetic identity and precedence matrix case 25
esid: sec-ecmascript-language-expressions
---*/
const a = 3, b = -20;
assert.sameValue(a + b, -17);
assert.sameValue(a - b, 23);
assert.sameValue(a * b, -60);
assert.sameValue((a + b) * (a - b), -391);
