/*---
description: Arithmetic identity and precedence matrix case 30
esid: sec-ecmascript-language-expressions
---*/
const a = -12, b = -5;
assert.sameValue(a + b, -17);
assert.sameValue(a - b, -7);
assert.sameValue(a * b, 60);
assert.sameValue((a + b) * (a - b), 119);
