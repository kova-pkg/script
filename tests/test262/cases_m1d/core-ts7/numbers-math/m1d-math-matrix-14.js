/*---
description: Math floor/ceil/trunc/abs/sign matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const v = -4.5;
assert.sameValue(Math.floor(v), -5);
assert.sameValue(Math.ceil(v), -4);
assert.sameValue(Math.trunc(v), -4);
assert.sameValue(Math.abs(v), 4.5);
assert.sameValue(Math.sign(v), -1);
