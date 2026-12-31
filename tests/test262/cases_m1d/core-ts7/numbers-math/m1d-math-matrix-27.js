/*---
description: Math floor/ceil/trunc/abs/sign matrix case 27
esid: sec-ecmascript-language-expressions
---*/
const v = 5.25;
assert.sameValue(Math.floor(v), 5);
assert.sameValue(Math.ceil(v), 6);
assert.sameValue(Math.trunc(v), 5);
assert.sameValue(Math.abs(v), 5.25);
assert.sameValue(Math.sign(v), 1);
