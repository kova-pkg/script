/*---
description: ES2023 toSorted/toReversed/at matrix case 9
esid: sec-ecmascript-language-expressions
---*/
const a = [-9,4,-12,1,14,-2];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-12,-9,-2,1,4,14");
assert.sameValue(a.toReversed().join(","), "-2,14,1,-12,4,-9");
assert.sameValue(a.at(-1), -2);
assert.sameValue(a.join(","), "-9,4,-12,1,14,-2");
