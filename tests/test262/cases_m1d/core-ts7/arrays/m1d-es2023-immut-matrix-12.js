/*---
description: ES2023 toSorted/toReversed/at matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const a = [12,-4,9,-7,6,-10];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-10,-7,-4,6,9,12");
assert.sameValue(a.toReversed().join(","), "-10,6,-7,9,-4,12");
assert.sameValue(a.at(-1), -10);
assert.sameValue(a.join(","), "12,-4,9,-7,6,-10");
