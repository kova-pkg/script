/*---
description: ES2023 toSorted/toReversed/at matrix case 29
esid: sec-ecmascript-language-expressions
---*/
const a = [-14,-1,12,-4,9,-7];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-14,-7,-4,-1,9,12");
assert.sameValue(a.toReversed().join(","), "-7,9,-4,12,-1,-14");
assert.sameValue(a.at(-1), -7);
assert.sameValue(a.join(","), "-14,-1,12,-4,9,-7");
