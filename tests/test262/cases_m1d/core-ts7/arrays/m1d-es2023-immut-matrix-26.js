/*---
description: ES2023 toSorted/toReversed/at matrix case 26
esid: sec-ecmascript-language-expressions
---*/
const a = [-6,7,-9,4,-12,1];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-12,-9,-6,1,4,7");
assert.sameValue(a.toReversed().join(","), "1,-12,4,-9,7,-6");
assert.sameValue(a.at(-1), 1);
assert.sameValue(a.join(","), "-6,7,-9,4,-12,1");
