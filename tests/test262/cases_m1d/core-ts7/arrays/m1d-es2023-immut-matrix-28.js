/*---
description: ES2023 toSorted/toReversed/at matrix case 28
esid: sec-ecmascript-language-expressions
---*/
const a = [8,-8,5,-11,2,-14];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-14,-11,-8,2,5,8");
assert.sameValue(a.toReversed().join(","), "-14,2,-11,5,-8,8");
assert.sameValue(a.at(-1), -14);
assert.sameValue(a.join(","), "8,-8,5,-11,2,-14");
