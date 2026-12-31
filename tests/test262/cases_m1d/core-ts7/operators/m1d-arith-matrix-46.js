/*---
description: Arithmetic identity and precedence matrix case 46
esid: sec-ecmascript-language-expressions
---*/
const a = 0, b = 11;
assert.sameValue(a + b, 11);
assert.sameValue(a - b, -11);
assert.sameValue(a * b, 0);
assert.sameValue((a + b) * (a - b), -121);
