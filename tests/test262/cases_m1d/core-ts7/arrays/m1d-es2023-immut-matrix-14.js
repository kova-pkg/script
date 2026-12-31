/*---
description: ES2023 toSorted/toReversed/at matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const a = [-3,10,-6,7,-9,4];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-9,-6,-3,4,7,10");
assert.sameValue(a.toReversed().join(","), "4,-9,7,-6,10,-3");
assert.sameValue(a.at(-1), 4);
assert.sameValue(a.join(","), "-3,10,-6,7,-9,4");
