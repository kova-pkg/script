/*---
description: Object dynamic key / descriptor / assign matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_15"]: 31 };
const copy = Object.assign({}, obj, { extra: 15 });
assert.sameValue(Object.hasOwn(copy, "prop_15"), true);
assert.sameValue(copy["prop_15"], 31);
assert.sameValue(copy.extra, 15);
assert.sameValue(Object.keys(copy).length, 2);
