/*---
description: ES2023 toSorted/toReversed/at matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const a = [-8,5,-11,2,-14,-1];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-14,-11,-8,-1,2,5");
assert.sameValue(a.toReversed().join(","), "-1,-14,2,-11,5,-8");
assert.sameValue(a.at(-1), -1);
assert.sameValue(a.join(","), "-8,5,-11,2,-14,-1");
