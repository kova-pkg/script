/*---
description: ES2023 toSorted/toReversed/at matrix case 20
esid: sec-ecmascript-language-expressions
---*/
const a = [10,-6,7,-9,4,-12];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-12,-9,-6,4,7,10");
assert.sameValue(a.toReversed().join(","), "-12,4,-9,7,-6,10");
assert.sameValue(a.at(-1), -12);
assert.sameValue(a.join(","), "10,-6,7,-9,4,-12");
