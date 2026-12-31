/*---
description: Arithmetic identity and precedence matrix case 35
esid: sec-ecmascript-language-expressions
---*/
const a = 23, b = 10;
assert.sameValue(a + b, 33);
assert.sameValue(a - b, 13);
assert.sameValue(a * b, 230);
assert.sameValue((a + b) * (a - b), 429);
