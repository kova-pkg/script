/*---
description: ES2023 toSorted/toReversed/at matrix case 22
esid: sec-ecmascript-language-expressions
---*/
const a = [-5,8,-8,5,-11,2];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-11,-8,-5,2,5,8");
assert.sameValue(a.toReversed().join(","), "2,-11,5,-8,8,-5");
assert.sameValue(a.at(-1), 2);
assert.sameValue(a.join(","), "-5,8,-8,5,-11,2");
