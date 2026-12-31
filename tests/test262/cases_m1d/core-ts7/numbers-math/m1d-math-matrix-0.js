/*---
description: Math floor/ceil/trunc/abs/sign matrix case 0
esid: sec-ecmascript-language-expressions
---*/
const v = -15;
assert.sameValue(Math.floor(v), -15);
assert.sameValue(Math.ceil(v), -15);
assert.sameValue(Math.trunc(v), -15);
assert.sameValue(Math.abs(v), 15);
assert.sameValue(Math.sign(v), -1);
