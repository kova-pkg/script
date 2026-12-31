/*---
description: Object dynamic key / descriptor / assign matrix case 18
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_18"]: 37 };
const copy = Object.assign({}, obj, { extra: 18 });
assert.sameValue(Object.hasOwn(copy, "prop_18"), true);
assert.sameValue(copy["prop_18"], 37);
assert.sameValue(copy.extra, 18);
assert.sameValue(Object.keys(copy).length, 2);
