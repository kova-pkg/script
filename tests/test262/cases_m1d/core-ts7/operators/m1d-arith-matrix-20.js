/*---
description: Arithmetic identity and precedence matrix case 20
esid: sec-ecmascript-language-expressions
---*/
const a = 18, b = 5;
assert.sameValue(a + b, 23);
assert.sameValue(a - b, 13);
assert.sameValue(a * b, 90);
assert.sameValue((a + b) * (a - b), 299);
