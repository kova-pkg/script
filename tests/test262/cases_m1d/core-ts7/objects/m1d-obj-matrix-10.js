/*---
description: Object dynamic key / descriptor / assign matrix case 10
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_10"]: 21 };
const copy = Object.assign({}, obj, { extra: 10 });
assert.sameValue(Object.hasOwn(copy, "prop_10"), true);
assert.sameValue(copy["prop_10"], 21);
assert.sameValue(copy.extra, 10);
assert.sameValue(Object.keys(copy).length, 2);
