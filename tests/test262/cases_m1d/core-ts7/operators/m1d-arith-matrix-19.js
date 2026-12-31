/*---
description: Arithmetic identity and precedence matrix case 19
esid: sec-ecmascript-language-expressions
---*/
const a = 11, b = -6;
assert.sameValue(a + b, 5);
assert.sameValue(a - b, 17);
assert.sameValue(a * b, -66);
assert.sameValue((a + b) * (a - b), 85);
