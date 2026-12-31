/*---
description: Object dynamic key / descriptor / assign matrix case 26
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_26"]: 53 };
const copy = Object.assign({}, obj, { extra: 26 });
assert.sameValue(Object.hasOwn(copy, "prop_26"), true);
assert.sameValue(copy["prop_26"], 53);
assert.sameValue(copy.extra, 26);
assert.sameValue(Object.keys(copy).length, 2);
