/*---
description: Math floor/ceil/trunc/abs/sign matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const v = -10.5;
assert.sameValue(Math.floor(v), -11);
assert.sameValue(Math.ceil(v), -10);
assert.sameValue(Math.trunc(v), -10);
assert.sameValue(Math.abs(v), 10.5);
assert.sameValue(Math.sign(v), -1);
