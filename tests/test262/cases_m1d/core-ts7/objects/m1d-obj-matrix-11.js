/*---
description: Object dynamic key / descriptor / assign matrix case 11
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_11"]: 23 };
const copy = Object.assign({}, obj, { extra: 11 });
assert.sameValue(Object.hasOwn(copy, "prop_11"), true);
assert.sameValue(copy["prop_11"], 23);
assert.sameValue(copy.extra, 11);
assert.sameValue(Object.keys(copy).length, 2);
