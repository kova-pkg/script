/*---
description: Arithmetic identity and precedence matrix case 43
esid: sec-ecmascript-language-expressions
---*/
const a = -21, b = 18;
assert.sameValue(a + b, -3);
assert.sameValue(a - b, -39);
assert.sameValue(a * b, -378);
assert.sameValue((a + b) * (a - b), 117);
