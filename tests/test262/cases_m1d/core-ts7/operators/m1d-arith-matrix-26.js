/*---
description: Arithmetic identity and precedence matrix case 26
esid: sec-ecmascript-language-expressions
---*/
const a = 10, b = -9;
assert.sameValue(a + b, 1);
assert.sameValue(a - b, 19);
assert.sameValue(a * b, -90);
assert.sameValue((a + b) * (a - b), 19);
