/*---
description: ES2023 toSorted/toReversed/at matrix case 21
esid: sec-ecmascript-language-expressions
---*/
const a = [-12,1,14,-2,11,-5];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-12,-5,-2,1,11,14");
assert.sameValue(a.toReversed().join(","), "-5,11,-2,14,1,-12");
assert.sameValue(a.at(-1), -5);
assert.sameValue(a.join(","), "-12,1,14,-2,11,-5");
