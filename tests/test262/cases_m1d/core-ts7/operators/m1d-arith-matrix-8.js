/*---
description: Arithmetic identity and precedence matrix case 8
esid: sec-ecmascript-language-expressions
---*/
const a = -16, b = -7;
assert.sameValue(a + b, -23);
assert.sameValue(a - b, -9);
assert.sameValue(a * b, 112);
assert.sameValue((a + b) * (a - b), 207);
