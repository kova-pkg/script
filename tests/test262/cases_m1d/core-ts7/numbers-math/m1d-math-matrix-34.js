/*---
description: Math floor/ceil/trunc/abs/sign matrix case 34
esid: sec-ecmascript-language-expressions
---*/
const v = 10.5;
assert.sameValue(Math.floor(v), 10);
assert.sameValue(Math.ceil(v), 11);
assert.sameValue(Math.trunc(v), 10);
assert.sameValue(Math.abs(v), 10.5);
assert.sameValue(Math.sign(v), 1);
