/*---
description: Math floor/ceil/trunc/abs/sign matrix case 9
esid: sec-ecmascript-language-expressions
---*/
const v = -8.25;
assert.sameValue(Math.floor(v), -9);
assert.sameValue(Math.ceil(v), -8);
assert.sameValue(Math.trunc(v), -8);
assert.sameValue(Math.abs(v), 8.25);
assert.sameValue(Math.sign(v), -1);
