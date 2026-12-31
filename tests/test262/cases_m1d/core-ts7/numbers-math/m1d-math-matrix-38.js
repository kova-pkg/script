/*---
description: Math floor/ceil/trunc/abs/sign matrix case 38
esid: sec-ecmascript-language-expressions
---*/
const v = 13.5;
assert.sameValue(Math.floor(v), 13);
assert.sameValue(Math.ceil(v), 14);
assert.sameValue(Math.trunc(v), 13);
assert.sameValue(Math.abs(v), 13.5);
assert.sameValue(Math.sign(v), 1);
