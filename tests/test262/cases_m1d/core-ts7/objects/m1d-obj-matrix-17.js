/*---
description: Object dynamic key / descriptor / assign matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_17"]: 35 };
const copy = Object.assign({}, obj, { extra: 17 });
assert.sameValue(Object.hasOwn(copy, "prop_17"), true);
assert.sameValue(copy["prop_17"], 35);
assert.sameValue(copy.extra, 17);
assert.sameValue(Object.keys(copy).length, 2);
