/*---
description: ES2023 toSorted/toReversed/at matrix case 11
esid: sec-ecmascript-language-expressions
---*/
const a = [5,-11,2,-14,-1,12];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-14,-11,-1,2,5,12");
assert.sameValue(a.toReversed().join(","), "12,-1,-14,2,-11,5");
assert.sameValue(a.at(-1), 12);
assert.sameValue(a.join(","), "5,-11,2,-14,-1,12");
