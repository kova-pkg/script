/*---
description: Object dynamic key / descriptor / assign matrix case 13
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_13"]: 27 };
const copy = Object.assign({}, obj, { extra: 13 });
assert.sameValue(Object.hasOwn(copy, "prop_13"), true);
assert.sameValue(copy["prop_13"], 27);
assert.sameValue(copy.extra, 13);
assert.sameValue(Object.keys(copy).length, 2);
