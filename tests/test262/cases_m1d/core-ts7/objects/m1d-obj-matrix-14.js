/*---
description: Object dynamic key / descriptor / assign matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_14"]: 29 };
const copy = Object.assign({}, obj, { extra: 14 });
assert.sameValue(Object.hasOwn(copy, "prop_14"), true);
assert.sameValue(copy["prop_14"], 29);
assert.sameValue(copy.extra, 14);
assert.sameValue(Object.keys(copy).length, 2);
