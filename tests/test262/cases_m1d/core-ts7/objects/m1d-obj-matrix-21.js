/*---
description: Object dynamic key / descriptor / assign matrix case 21
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_21"]: 43 };
const copy = Object.assign({}, obj, { extra: 21 });
assert.sameValue(Object.hasOwn(copy, "prop_21"), true);
assert.sameValue(copy["prop_21"], 43);
assert.sameValue(copy.extra, 21);
assert.sameValue(Object.keys(copy).length, 2);
