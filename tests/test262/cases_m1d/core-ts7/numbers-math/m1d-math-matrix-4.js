/*---
description: Math floor/ceil/trunc/abs/sign matrix case 4
esid: sec-ecmascript-language-expressions
---*/
const v = -12;
assert.sameValue(Math.floor(v), -12);
assert.sameValue(Math.ceil(v), -12);
assert.sameValue(Math.trunc(v), -12);
assert.sameValue(Math.abs(v), 12);
assert.sameValue(Math.sign(v), -1);
