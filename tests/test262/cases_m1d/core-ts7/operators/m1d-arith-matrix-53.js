/*---
description: Arithmetic identity and precedence matrix case 53
esid: sec-ecmascript-language-expressions
---*/
const a = -1, b = 8;
assert.sameValue(a + b, 7);
assert.sameValue(a - b, -9);
assert.sameValue(a * b, -8);
assert.sameValue((a + b) * (a - b), -63);
