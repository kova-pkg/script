/*---
description: Arithmetic identity and precedence matrix case 51
esid: sec-ecmascript-language-expressions
---*/
const a = -15, b = -14;
assert.sameValue(a + b, -29);
assert.sameValue(a - b, -1);
assert.sameValue(a * b, 210);
assert.sameValue((a + b) * (a - b), 29);
