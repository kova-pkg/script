/*---
description: Object dynamic key / descriptor / assign matrix case 4
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_4"]: 9 };
const copy = Object.assign({}, obj, { extra: 4 });
assert.sameValue(Object.hasOwn(copy, "prop_4"), true);
assert.sameValue(copy["prop_4"], 9);
assert.sameValue(copy.extra, 4);
assert.sameValue(Object.keys(copy).length, 2);
