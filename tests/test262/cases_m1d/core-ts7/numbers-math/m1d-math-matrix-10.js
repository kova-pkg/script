/*---
description: Math floor/ceil/trunc/abs/sign matrix case 10
esid: sec-ecmascript-language-expressions
---*/
const v = -7.5;
assert.sameValue(Math.floor(v), -8);
assert.sameValue(Math.ceil(v), -7);
assert.sameValue(Math.trunc(v), -7);
assert.sameValue(Math.abs(v), 7.5);
assert.sameValue(Math.sign(v), -1);
