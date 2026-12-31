/*---
description: Arithmetic identity and precedence matrix case 50
esid: sec-ecmascript-language-expressions
---*/
const a = -22, b = 15;
assert.sameValue(a + b, -7);
assert.sameValue(a - b, -37);
assert.sameValue(a * b, -330);
assert.sameValue((a + b) * (a - b), 259);
