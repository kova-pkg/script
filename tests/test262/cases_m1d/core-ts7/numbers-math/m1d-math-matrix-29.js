/*---
description: Math floor/ceil/trunc/abs/sign matrix case 29
esid: sec-ecmascript-language-expressions
---*/
const v = 6.75;
assert.sameValue(Math.floor(v), 6);
assert.sameValue(Math.ceil(v), 7);
assert.sameValue(Math.trunc(v), 6);
assert.sameValue(Math.abs(v), 6.75);
assert.sameValue(Math.sign(v), 1);
