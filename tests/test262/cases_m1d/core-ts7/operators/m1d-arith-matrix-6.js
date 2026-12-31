/*---
description: Arithmetic identity and precedence matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const a = 20, b = 11;
assert.sameValue(a + b, 31);
assert.sameValue(a - b, 9);
assert.sameValue(a * b, 220);
assert.sameValue((a + b) * (a - b), 279);
