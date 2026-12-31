/*---
description: Object dynamic key / descriptor / assign matrix case 22
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_22"]: 45 };
const copy = Object.assign({}, obj, { extra: 22 });
assert.sameValue(Object.hasOwn(copy, "prop_22"), true);
assert.sameValue(copy["prop_22"], 45);
assert.sameValue(copy.extra, 22);
assert.sameValue(Object.keys(copy).length, 2);
