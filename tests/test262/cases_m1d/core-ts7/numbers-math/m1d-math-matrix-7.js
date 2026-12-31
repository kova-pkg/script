/*---
description: Math floor/ceil/trunc/abs/sign matrix case 7
esid: sec-ecmascript-language-expressions
---*/
const v = -9.75;
assert.sameValue(Math.floor(v), -10);
assert.sameValue(Math.ceil(v), -9);
assert.sameValue(Math.trunc(v), -9);
assert.sameValue(Math.abs(v), 9.75);
assert.sameValue(Math.sign(v), -1);
