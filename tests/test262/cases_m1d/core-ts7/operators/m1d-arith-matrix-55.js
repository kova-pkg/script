/*---
description: Arithmetic identity and precedence matrix case 55
esid: sec-ecmascript-language-expressions
---*/
const a = 13, b = -10;
assert.sameValue(a + b, 3);
assert.sameValue(a - b, 23);
assert.sameValue(a * b, -130);
assert.sameValue((a + b) * (a - b), 69);
