/*---
description: Object dynamic key / descriptor / assign matrix case 24
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_24"]: 49 };
const copy = Object.assign({}, obj, { extra: 24 });
assert.sameValue(Object.hasOwn(copy, "prop_24"), true);
assert.sameValue(copy["prop_24"], 49);
assert.sameValue(copy.extra, 24);
assert.sameValue(Object.keys(copy).length, 2);
