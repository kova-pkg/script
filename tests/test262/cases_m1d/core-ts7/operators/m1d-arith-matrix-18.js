/*---
description: Arithmetic identity and precedence matrix case 18
esid: sec-ecmascript-language-expressions
---*/
const a = 4, b = -17;
assert.sameValue(a + b, -13);
assert.sameValue(a - b, 21);
assert.sameValue(a * b, -68);
assert.sameValue((a + b) * (a - b), -273);
