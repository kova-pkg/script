/*---
description: Arithmetic identity and precedence matrix case 57
esid: sec-ecmascript-language-expressions
---*/
const a = -23, b = 12;
assert.sameValue(a + b, -11);
assert.sameValue(a - b, -35);
assert.sameValue(a * b, -276);
assert.sameValue((a + b) * (a - b), 385);
