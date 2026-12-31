/*---
description: Object dynamic key / descriptor / assign matrix case 3
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_3"]: 7 };
const copy = Object.assign({}, obj, { extra: 3 });
assert.sameValue(Object.hasOwn(copy, "prop_3"), true);
assert.sameValue(copy["prop_3"], 7);
assert.sameValue(copy.extra, 3);
assert.sameValue(Object.keys(copy).length, 2);
