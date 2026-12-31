/*---
description: Math floor/ceil/trunc/abs/sign matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const v = -3;
assert.sameValue(Math.floor(v), -3);
assert.sameValue(Math.ceil(v), -3);
assert.sameValue(Math.trunc(v), -3);
assert.sameValue(Math.abs(v), 3);
assert.sameValue(Math.sign(v), -1);
