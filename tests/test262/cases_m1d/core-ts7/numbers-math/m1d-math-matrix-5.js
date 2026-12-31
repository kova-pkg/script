/*---
description: Math floor/ceil/trunc/abs/sign matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const v = -11.25;
assert.sameValue(Math.floor(v), -12);
assert.sameValue(Math.ceil(v), -11);
assert.sameValue(Math.trunc(v), -11);
assert.sameValue(Math.abs(v), 11.25);
assert.sameValue(Math.sign(v), -1);
