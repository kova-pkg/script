/*---
description: ES2023 toSorted/toReversed/at matrix case 3
esid: sec-ecmascript-language-expressions
---*/
const a = [7,-9,4,-12,1,14];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-12,-9,1,4,7,14");
assert.sameValue(a.toReversed().join(","), "14,1,-12,4,-9,7");
assert.sameValue(a.at(-1), 14);
assert.sameValue(a.join(","), "7,-9,4,-12,1,14");
