/*---
description: Arithmetic identity and precedence matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const a = -24, b = 19;
assert.sameValue(a + b, -5);
assert.sameValue(a - b, -43);
assert.sameValue(a * b, -456);
assert.sameValue((a + b) * (a - b), 215);
