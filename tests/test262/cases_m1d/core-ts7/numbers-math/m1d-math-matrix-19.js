/*---
description: Math floor/ceil/trunc/abs/sign matrix case 19
esid: sec-ecmascript-language-expressions
---*/
const v = -0.75;
assert.sameValue(Math.floor(v), -1);
assert.sameValue(Math.ceil(v), -0);
assert.sameValue(Math.trunc(v), -0);
assert.sameValue(Math.abs(v), 0.75);
assert.sameValue(Math.sign(v), -1);
