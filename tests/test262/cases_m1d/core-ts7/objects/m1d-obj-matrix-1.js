/*---
description: Object dynamic key / descriptor / assign matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_1"]: 3 };
const copy = Object.assign({}, obj, { extra: 1 });
assert.sameValue(Object.hasOwn(copy, "prop_1"), true);
assert.sameValue(copy["prop_1"], 3);
assert.sameValue(copy.extra, 1);
assert.sameValue(Object.keys(copy).length, 2);
