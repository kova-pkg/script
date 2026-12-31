/*---
description: Arithmetic identity and precedence matrix case 47
esid: sec-ecmascript-language-expressions
---*/
const a = 7, b = -18;
assert.sameValue(a + b, -11);
assert.sameValue(a - b, 25);
assert.sameValue(a * b, -126);
assert.sameValue((a + b) * (a - b), -275);
