/*---
description: Math floor/ceil/trunc/abs/sign matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const v = -3.75;
assert.sameValue(Math.floor(v), -4);
assert.sameValue(Math.ceil(v), -3);
assert.sameValue(Math.trunc(v), -3);
assert.sameValue(Math.abs(v), 3.75);
assert.sameValue(Math.sign(v), -1);
