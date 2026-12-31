/*---
description: ES2023 toSorted/toReversed/at matrix case 13
esid: sec-ecmascript-language-expressions
---*/
const a = [-10,3,-13,0,13,-3];
assert.sameValue(a.toSorted((x, y) => x - y).join(","), "-13,-10,-3,0,3,13");
assert.sameValue(a.toReversed().join(","), "-3,13,0,-13,3,-10");
assert.sameValue(a.at(-1), -3);
assert.sameValue(a.join(","), "-10,3,-13,0,13,-3");
