/*---
description: Arithmetic identity and precedence matrix case 7
esid: sec-ecmascript-language-expressions
---*/
const a = -23, b = -18;
assert.sameValue(a + b, -41);
assert.sameValue(a - b, -5);
assert.sameValue(a * b, 414);
assert.sameValue((a + b) * (a - b), 205);
