/*---
description: Arithmetic identity and precedence matrix case 3
esid: sec-ecmascript-language-expressions
---*/
const a = -1, b = 18;
assert.sameValue(a + b, 17);
assert.sameValue(a - b, -19);
assert.sameValue(a * b, -18);
assert.sameValue((a + b) * (a - b), -323);
