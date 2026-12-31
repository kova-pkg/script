/*---
description: Object dynamic key / descriptor / assign matrix case 19
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_19"]: 39 };
const copy = Object.assign({}, obj, { extra: 19 });
assert.sameValue(Object.hasOwn(copy, "prop_19"), true);
assert.sameValue(copy["prop_19"], 39);
assert.sameValue(copy.extra, 19);
assert.sameValue(Object.keys(copy).length, 2);
