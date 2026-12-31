/*---
description: Object dynamic key / descriptor / assign matrix case 25
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_25"]: 51 };
const copy = Object.assign({}, obj, { extra: 25 });
assert.sameValue(Object.hasOwn(copy, "prop_25"), true);
assert.sameValue(copy["prop_25"], 51);
assert.sameValue(copy.extra, 25);
assert.sameValue(Object.keys(copy).length, 2);
