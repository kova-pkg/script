/*---
description: Object dynamic key / descriptor / assign matrix case 29
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_29"]: 59 };
const copy = Object.assign({}, obj, { extra: 29 });
assert.sameValue(Object.hasOwn(copy, "prop_29"), true);
assert.sameValue(copy["prop_29"], 59);
assert.sameValue(copy.extra, 29);
assert.sameValue(Object.keys(copy).length, 2);
