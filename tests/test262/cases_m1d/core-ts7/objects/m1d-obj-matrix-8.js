/*---
description: Object dynamic key / descriptor / assign matrix case 8
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_8"]: 17 };
const copy = Object.assign({}, obj, { extra: 8 });
assert.sameValue(Object.hasOwn(copy, "prop_8"), true);
assert.sameValue(copy["prop_8"], 17);
assert.sameValue(copy.extra, 8);
assert.sameValue(Object.keys(copy).length, 2);
