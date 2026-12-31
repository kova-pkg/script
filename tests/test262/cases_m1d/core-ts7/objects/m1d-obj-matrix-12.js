/*---
description: Object dynamic key / descriptor / assign matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_12"]: 25 };
const copy = Object.assign({}, obj, { extra: 12 });
assert.sameValue(Object.hasOwn(copy, "prop_12"), true);
assert.sameValue(copy["prop_12"], 25);
assert.sameValue(copy.extra, 12);
assert.sameValue(Object.keys(copy).length, 2);
