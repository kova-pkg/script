/*---
description: ES2023 toSorted/toReversed/at matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const a = [-11,2,-14,-1,12,-4];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-14,-11,-4,-1,2,12");
assert.sameValue(a.toReversed().join(","), "-4,12,-1,-14,2,-11");
assert.sameValue(a.at(-1), -4);
assert.sameValue(a.join(","), "-11,2,-14,-1,12,-4");
