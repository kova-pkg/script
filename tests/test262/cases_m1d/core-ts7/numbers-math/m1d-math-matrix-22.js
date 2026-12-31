/*---
description: Math floor/ceil/trunc/abs/sign matrix case 22
esid: sec-ecmascript-language-expressions
---*/
const v = 1.5;
assert.sameValue(Math.floor(v), 1);
assert.sameValue(Math.ceil(v), 2);
assert.sameValue(Math.trunc(v), 1);
assert.sameValue(Math.abs(v), 1.5);
assert.sameValue(Math.sign(v), 1);
