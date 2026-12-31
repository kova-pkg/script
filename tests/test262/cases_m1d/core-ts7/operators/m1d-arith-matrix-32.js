/*---
description: Arithmetic identity and precedence matrix case 32
esid: sec-ecmascript-language-expressions
---*/
const a = 2, b = 17;
assert.sameValue(a + b, 19);
assert.sameValue(a - b, -15);
assert.sameValue(a * b, 34);
assert.sameValue((a + b) * (a - b), -285);
