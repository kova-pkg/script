/*---
description: ES2023 toSorted/toReversed/at matrix case 4
esid: sec-ecmascript-language-expressions
---*/
const a = [14,-2,11,-5,8,-8];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-8,-5,-2,8,11,14");
assert.sameValue(a.toReversed().join(","), "-8,8,-5,11,-2,14");
assert.sameValue(a.at(-1), -8);
assert.sameValue(a.join(","), "14,-2,11,-5,8,-8");
