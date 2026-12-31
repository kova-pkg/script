/*---
description: ES2023 toSorted/toReversed/at matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const a = [4,-12,1,14,-2,11];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-12,-2,1,4,11,14");
assert.sameValue(a.toReversed().join(","), "11,-2,14,1,-12,4");
assert.sameValue(a.at(-1), 11);
assert.sameValue(a.join(","), "4,-12,1,14,-2,11");
