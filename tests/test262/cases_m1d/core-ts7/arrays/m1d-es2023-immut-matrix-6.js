/*---
description: ES2023 toSorted/toReversed/at matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const a = [-1,12,-4,9,-7,6];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-7,-4,-1,6,9,12");
assert.sameValue(a.toReversed().join(","), "6,-7,9,-4,12,-1");
assert.sameValue(a.at(-1), 6);
assert.sameValue(a.join(","), "-1,12,-4,9,-7,6");
