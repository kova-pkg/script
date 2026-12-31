/*---
description: ES2023 toSorted/toReversed/at matrix case 8
esid: sec-ecmascript-language-expressions
---*/
const a = [13,-3,10,-6,7,-9];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-9,-6,-3,7,10,13");
assert.sameValue(a.toReversed().join(","), "-9,7,-6,10,-3,13");
assert.sameValue(a.at(-1), -9);
assert.sameValue(a.join(","), "13,-3,10,-6,7,-9");
