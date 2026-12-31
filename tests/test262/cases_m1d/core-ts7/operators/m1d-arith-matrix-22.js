/*---
description: Arithmetic identity and precedence matrix case 22
esid: sec-ecmascript-language-expressions
---*/
const a = -18, b = -13;
assert.sameValue(a + b, -31);
assert.sameValue(a - b, -5);
assert.sameValue(a * b, 234);
assert.sameValue((a + b) * (a - b), 155);
