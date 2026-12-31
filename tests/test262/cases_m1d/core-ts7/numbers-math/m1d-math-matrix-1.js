/*---
description: Math floor/ceil/trunc/abs/sign matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const v = -14.25;
assert.sameValue(Math.floor(v), -15);
assert.sameValue(Math.ceil(v), -14);
assert.sameValue(Math.trunc(v), -14);
assert.sameValue(Math.abs(v), 14.25);
assert.sameValue(Math.sign(v), -1);
