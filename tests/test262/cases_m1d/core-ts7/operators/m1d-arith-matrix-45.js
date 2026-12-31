/*---
description: Arithmetic identity and precedence matrix case 45
esid: sec-ecmascript-language-expressions
---*/
const a = -7, b = 0;
assert.sameValue(a + b, -7);
assert.sameValue(a - b, -7);
assert.sameValue(a * b, -0);
assert.sameValue((a + b) * (a - b), 49);
