/*---
description: Math floor/ceil/trunc/abs/sign matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const v = -2.25;
assert.sameValue(Math.floor(v), -3);
assert.sameValue(Math.ceil(v), -2);
assert.sameValue(Math.trunc(v), -2);
assert.sameValue(Math.abs(v), 2.25);
assert.sameValue(Math.sign(v), -1);
