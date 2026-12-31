/*---
description: ES2023 toSorted/toReversed/at matrix case 24
esid: sec-ecmascript-language-expressions
---*/
const a = [9,-7,6,-10,3,-13];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-13,-10,-7,3,6,9");
assert.sameValue(a.toReversed().join(","), "-13,3,-10,6,-7,9");
assert.sameValue(a.at(-1), -13);
assert.sameValue(a.join(","), "9,-7,6,-10,3,-13");
