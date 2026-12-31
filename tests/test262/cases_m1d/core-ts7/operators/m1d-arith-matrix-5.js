/*---
description: Arithmetic identity and precedence matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const a = 13, b = 0;
assert.sameValue(a + b, 13);
assert.sameValue(a - b, 13);
assert.sameValue(a * b, 0);
assert.sameValue((a + b) * (a - b), 169);
