/*---
description: Arithmetic identity and precedence matrix case 49
esid: sec-ecmascript-language-expressions
---*/
const a = 21, b = 4;
assert.sameValue(a + b, 25);
assert.sameValue(a - b, 17);
assert.sameValue(a * b, 84);
assert.sameValue((a + b) * (a - b), 425);
