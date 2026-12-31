/*---
description: ES2023 toSorted/toReversed/at matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const a = [11,-5,8,-8,5,-11];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-11,-8,-5,5,8,11");
assert.sameValue(a.toReversed().join(","), "-11,5,-8,8,-5,11");
assert.sameValue(a.at(-1), -11);
assert.sameValue(a.join(","), "11,-5,8,-8,5,-11");
