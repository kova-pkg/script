/*---
description: Arithmetic identity and precedence matrix case 38
esid: sec-ecmascript-language-expressions
---*/
const a = -6, b = 3;
assert.sameValue(a + b, -3);
assert.sameValue(a - b, -9);
assert.sameValue(a * b, -18);
assert.sameValue((a + b) * (a - b), 27);
