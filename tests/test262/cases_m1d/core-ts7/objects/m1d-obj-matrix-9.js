/*---
description: Object dynamic key / descriptor / assign matrix case 9
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_9"]: 19 };
const copy = Object.assign({}, obj, { extra: 9 });
assert.sameValue(Object.hasOwn(copy, "prop_9"), true);
assert.sameValue(copy["prop_9"], 19);
assert.sameValue(copy.extra, 9);
assert.sameValue(Object.keys(copy).length, 2);
