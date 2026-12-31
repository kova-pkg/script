/*---
description: Object dynamic key / descriptor / assign matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_16"]: 33 };
const copy = Object.assign({}, obj, { extra: 16 });
assert.sameValue(Object.hasOwn(copy, "prop_16"), true);
assert.sameValue(copy["prop_16"], 33);
assert.sameValue(copy.extra, 16);
assert.sameValue(Object.keys(copy).length, 2);
