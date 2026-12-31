/*---
description: Arithmetic identity and precedence matrix case 2
esid: sec-ecmascript-language-expressions
---*/
const a = -8, b = 7;
assert.sameValue(a + b, -1);
assert.sameValue(a - b, -15);
assert.sameValue(a * b, -56);
assert.sameValue((a + b) * (a - b), 15);
