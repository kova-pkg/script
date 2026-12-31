/*---
description: Object dynamic key / descriptor / assign matrix case 2
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_2"]: 5 };
const copy = Object.assign({}, obj, { extra: 2 });
assert.sameValue(Object.hasOwn(copy, "prop_2"), true);
assert.sameValue(copy["prop_2"], 5);
assert.sameValue(copy.extra, 2);
assert.sameValue(Object.keys(copy).length, 2);
