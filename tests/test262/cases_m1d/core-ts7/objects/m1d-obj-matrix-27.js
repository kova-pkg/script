/*---
description: Object dynamic key / descriptor / assign matrix case 27
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_27"]: 55 };
const copy = Object.assign({}, obj, { extra: 27 });
assert.sameValue(Object.hasOwn(copy, "prop_27"), true);
assert.sameValue(copy["prop_27"], 55);
assert.sameValue(copy.extra, 27);
assert.sameValue(Object.keys(copy).length, 2);
