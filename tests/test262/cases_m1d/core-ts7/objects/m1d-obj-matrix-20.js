/*---
description: Object dynamic key / descriptor / assign matrix case 20
esid: sec-ecmascript-language-expressions
---*/
const obj = { ["prop_20"]: 41 };
const copy = Object.assign({}, obj, { extra: 20 });
assert.sameValue(Object.hasOwn(copy, "prop_20"), true);
assert.sameValue(copy["prop_20"], 41);
assert.sameValue(copy.extra, 20);
assert.sameValue(Object.keys(copy).length, 2);
