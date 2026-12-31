/*---
description: Object dynamic key / descriptor / assign matrix case 28
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_28"]: 57 };
const copy = Object.assign({}, obj, { extra: 28 });
assert.sameValue(Object.hasOwn(copy, "prop_28"), true);
assert.sameValue(copy["prop_28"], 57);
assert.sameValue(copy.extra, 28);
assert.sameValue(Object.keys(copy).length, 2);
