/*---
description: Object dynamic key / descriptor / assign matrix case 0
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_0"]: 1 };
const copy = Object.assign({}, obj, { extra: 0 });
assert.sameValue(Object.hasOwn(copy, "prop_0"), true);
assert.sameValue(copy["prop_0"], 1);
assert.sameValue(copy.extra, 0);
assert.sameValue(Object.keys(copy).length, 2);
