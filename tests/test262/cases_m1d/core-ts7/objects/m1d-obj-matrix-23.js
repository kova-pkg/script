/*---
description: Object dynamic key / descriptor / assign matrix case 23
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_23"]: 47 };
const copy = Object.assign({}, obj, { extra: 23 });
assert.sameValue(Object.hasOwn(copy, "prop_23"), true);
assert.sameValue(copy["prop_23"], 47);
assert.sameValue(copy.extra, 23);
assert.sameValue(Object.keys(copy).length, 2);
