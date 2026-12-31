/*---
description: Arithmetic identity and precedence matrix case 4
esid: sec-ecmascript-language-expressions
---*/
const a = 6, b = -11;
assert.sameValue(a + b, -5);
assert.sameValue(a - b, 17);
assert.sameValue(a * b, -66);
assert.sameValue((a + b) * (a - b), -85);
