/*---
description: ES2023 toSorted/toReversed/at matrix case 23
esid: sec-ecmascript-language-expressions
---*/
const a = [2,-14,-1,12,-4,9];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-14,-4,-1,2,9,12");
assert.sameValue(a.toReversed().join(","), "9,-4,12,-1,-14,2");
assert.sameValue(a.at(-1), 9);
assert.sameValue(a.join(","), "2,-14,-1,12,-4,9");
