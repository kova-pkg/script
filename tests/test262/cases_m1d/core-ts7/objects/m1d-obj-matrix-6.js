/*---
description: Object dynamic key / descriptor / assign matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_6"]: 13 };
const copy = Object.assign({}, obj, { extra: 6 });
assert.sameValue(Object.hasOwn(copy, "prop_6"), true);
assert.sameValue(copy["prop_6"], 13);
assert.sameValue(copy.extra, 6);
assert.sameValue(Object.keys(copy).length, 2);
