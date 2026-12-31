/*---
description: Math floor/ceil/trunc/abs/sign matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const v = -6;
assert.sameValue(Math.floor(v), -6);
assert.sameValue(Math.ceil(v), -6);
assert.sameValue(Math.trunc(v), -6);
assert.sameValue(Math.abs(v), 6);
assert.sameValue(Math.sign(v), -1);
