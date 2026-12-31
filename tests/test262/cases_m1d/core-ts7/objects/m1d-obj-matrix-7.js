/*---
description: Object dynamic key / descriptor / assign matrix case 7
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_7"]: 15 };
const copy = Object.assign({}, obj, { extra: 7 });
assert.sameValue(Object.hasOwn(copy, "prop_7"), true);
assert.sameValue(copy["prop_7"], 15);
assert.sameValue(copy.extra, 7);
assert.sameValue(Object.keys(copy).length, 2);
