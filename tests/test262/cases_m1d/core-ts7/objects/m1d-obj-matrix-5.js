/*---
description: Object dynamic key / descriptor / assign matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_5"]: 11 };
const copy = Object.assign({}, obj, { extra: 5 });
assert.sameValue(Object.hasOwn(copy, "prop_5"), true);
assert.sameValue(copy["prop_5"], 11);
assert.sameValue(copy.extra, 5);
assert.sameValue(Object.keys(copy).length, 2);
